#!/usr/bin/env bash
# Database Setup Bash Script
# Supports: PostgreSQL, MySQL, MongoDB
# Reads key=value pairs from an env file and creates DB/user/privileges.

set -Eeuo pipefail

ENV_FILE="database.env"
AUTO_YES="false"

usage() {
  cat <<EOF
Usage: $0 [-e <env_file>] [-y]
  -e  Path to environment file (default: database.env)
  -y  Auto-confirm (non-interactive)
EOF
}

# ---- Parse flags ----
while getopts ":e:yh" opt; do
  case "$opt" in
    e) ENV_FILE="$OPTARG" ;;
    y) AUTO_YES="true" ;;
    h) usage; exit 0 ;;
    \?) echo "Invalid option: -$OPTARG" >&2; usage; exit 1 ;;
  esac
done

# ---- Helpers ----
colour() { # $1=colour_name $2=msg
  local c="$1" msg="$2"
  declare -A C=(
    [red]="\033[31m" [green]="\033[32m" [yellow]="\033[33m"
    [blue]="\033[34m" [magenta]="\033[35m" [cyan]="\033[36m" [none]="\033[0m"
  )
  printf "%b%s%b\n" "${C[$c]}" "$msg" "${C[none]}"
}

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || {
    colour red "Required command '$1' not found. Please install it."; exit 1;
  }
}

# ---- Read env file into associative array CFG ----
declare -A CFG
read_env_file() {
  local file="$1"
  [[ -f "$file" ]] || { colour red "Environment file '$file' not found!"; exit 1; }
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%%$'\r'}"              # strip CR if present
    [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue
    IFS='=' read -r key val <<<"$line"
    key="$(echo -n "$key" | xargs)"    # trim
    val="${line#*=}"
    val="$(echo -n "$val" | xargs)"
    [[ -n "$key" ]] && CFG["$key"]="$val"
  done < "$file"
}

# ---- Summaries ----
show_config_summary() {
  cat <<EOF
$(colour magenta "=== Database Configuration Summary ===")
Database Type : ${CFG[DATABASE_TYPE]:-}
Database Name : ${CFG[DATABASE_NAME]:-}
Database User : ${CFG[DATABASE_USER]:-}
Server Host   : ${CFG[SERVER_HOST]:-}
Server Port   : ${CFG[SERVER_PORT]:-}
User Privs    : ${CFG[USER_PRIVILEGES]:-}
Admin Username: ${CFG[ADMIN_USERNAME]:-}
$(colour magenta "======================================")
EOF
}

confirm() {
  if [[ "$AUTO_YES" == "true" ]]; then
    return 0
  fi
  read -rp "Proceed with database setup? (y/N) " ans
  [[ "$ans" =~ ^[Yy]$ ]]
}

# ---- Initialize PostgreSQL ----
initialize_postgres() {
  colour green "Setting up PostgreSQL database..."
  require_cmd psql

  export PGPASSWORD="${CFG[ADMIN_PASSWORD]:-}"
  local host="${CFG[SERVER_HOST]}" port="${CFG[SERVER_PORT]}"
  local admin="${CFG[ADMIN_USERNAME]}" db="${CFG[DATABASE_NAME]}"
  local user="${CFG[DATABASE_USER]}" pass="${CFG[DATABASE_PASSWORD]}"
  local privs="${CFG[USER_PRIVILEGES]:-ALL}"

  colour cyan "Creating database '$db'..."
  if ! psql -h "$host" -p "$port" -U "$admin" -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$db';" | grep -q 1; then
    psql -h "$host" -p "$port" -U "$admin" -d postgres -c "CREATE DATABASE $db;" || colour yellow "Database creation failed or exists."
  else
    colour yellow "Database already exists."
  fi

  colour cyan "Creating user '$user'..."
  psql -h "$host" -p "$port" -U "$admin" -d postgres -c "DO \$\$
  BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '$user') THEN
      CREATE USER $user WITH PASSWORD '$pass';
    END IF;
  END \$\$;" || colour yellow "User creation failed or exists."

  colour cyan "Granting privileges..."
  if [[ "$privs" == "ALL" ]]; then
    psql -h "$host" -p "$port" -U "$admin" -d "$db" -v ON_ERROR_STOP=1 <<SQL || colour yellow "Grant(s) failed."
GRANT ALL PRIVILEGES ON DATABASE $db TO $user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO $user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO $user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO $user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO $user;
SQL
  else
    psql -h "$host" -p "$port" -U "$admin" -d "$db" -c "GRANT $privs ON DATABASE $db TO $user;" || colour yellow "Grant failed."
  fi

  unset PGPASSWORD
  colour green "PostgreSQL setup completed!"
}

# ---- Initialize MySQL ----
initialize_mysql() {
  colour green "Setting up MySQL database..."
  require_cmd mysql

  local host="${CFG[SERVER_HOST]}" port="${CFG[SERVER_PORT]}"
  local admin="${CFG[ADMIN_USERNAME]}" admin_pass="${CFG[ADMIN_PASSWORD]}"
  local db="${CFG[DATABASE_NAME]}" user="${CFG[DATABASE_USER]}" pass="${CFG[DATABASE_PASSWORD]}"
  local privs="${CFG[USER_PRIVILEGES]:-ALL PRIVILEGES}"

  colour cyan "Creating database '$db'..."
  mysql -h "$host" -P "$port" -u "$admin" -p"$admin_pass" -e "CREATE DATABASE IF NOT EXISTS \`$db\`;" || {
    colour red "Database creation failed."; return 1; }

  colour cyan "Creating user '$user'..."
  mysql -h "$host" -P "$port" -u "$admin" -p"$admin_pass" -e "CREATE USER IF NOT EXISTS '$user'@'%' IDENTIFIED BY '$pass';" || \
    colour yellow "User creation failed or exists."

  colour cyan "Granting privileges..."
  mysql -h "$host" -P "$port" -u "$admin" -p"$admin_pass" -e "GRANT $privs ON \`$db\`.* TO '$user'@'%'; FLUSH PRIVILEGES;" || {
    colour red "Grant failed."; return 1; }

  colour green "MySQL setup completed!"
}

# ---- Initialize MongoDB ----
initialize_mongo() {
  colour green "Setting up MongoDB database..."
  local mongoCmd=""
  if command -v mongosh >/dev/null 2>&1; then
    mongoCmd="mongosh"
  elif command -v mongo >/dev/null 2>&1; then
    mongoCmd="mongo"
  else
    colour red "Neither 'mongosh' nor 'mongo' found. Please install MongoDB client tools."
    return 1
  fi

  local host="${CFG[SERVER_HOST]}" port="${CFG[SERVER_PORT]}"
  local admin="${CFG[ADMIN_USERNAME]:-}" admin_pass="${CFG[ADMIN_PASSWORD]:-}"
  local db="${CFG[DATABASE_NAME]}" user="${CFG[DATABASE_USER]}" pass="${CFG[DATABASE_PASSWORD]}"
  local role="${CFG[USER_PRIVILEGES]:-readWrite}"

  colour cyan "Creating user '$user' with role '$role' on DB '$db'..."
  local tmpfile
  tmpfile="$(mktemp)"
  cat >"$tmpfile" <<EOS
use $db
db.createUser({
  user: "$user",
  pwd: "$pass",
  roles: [{ role: "$role", db: "$db" }]
})
EOS

  set +e
  if [[ -n "$admin" && -n "$admin_pass" ]]; then
    "$mongoCmd" "mongodb://$admin:$admin_pass@$host:$port/$db" --file "$tmpfile"
  else
    "$mongoCmd" --host "$host" --port "$port" "$db" --file "$tmpfile"
  fi
  local rc=$?
  set -e
  rm -f "$tmpfile"
  if [[ $rc -ne 0 ]]; then
    colour yellow "User creation may have failed or already exists (check server logs)."
  else
    colour green "MongoDB user created (or already exists)."
  fi
  colour green "MongoDB setup completed!"
}

# ---- Post-setup tests ----
test_database_setup() {
  colour yellow "Testing database setup..."
  local dtype
  dtype="$(echo -n "${CFG[DATABASE_TYPE]}" | tr '[:upper:]' '[:lower:]')"
  case "$dtype" in
    postgres)
      require_cmd psql
      export PGPASSWORD="${CFG[DATABASE_PASSWORD]}"
      if psql -h "${CFG[SERVER_HOST]}" -p "${CFG[SERVER_PORT]}" -U "${CFG[DATABASE_USER]}" -d "${CFG[DATABASE_NAME]}" -c 'SELECT current_database(), current_user;' >/dev/null 2>&1; then
        colour green "PostgreSQL connection test successful!"
      else
        colour yellow "PostgreSQL connection test failed."
      fi
      unset PGPASSWORD
      ;;
    mysql)
      require_cmd mysql
      if mysql -h "${CFG[SERVER_HOST]}" -P "${CFG[SERVER_PORT]}" -u "${CFG[DATABASE_USER]}" -p"${CFG[DATABASE_PASSWORD]}" --database="${CFG[DATABASE_NAME]}" -e 'SELECT DATABASE(), USER();' >/dev/null 2>&1; then
        colour green "MySQL connection test successful!"
      else
        colour yellow "MySQL connection test failed."
      fi
      ;;
    mongodb)
      colour green "MongoDB setup completed (manual verification recommended)."
      ;;
  esac
}

# ---- Main ----
main() {
  colour cyan "Database Setup Script Starting..."
  colour cyan "================================="

  read_env_file "$ENV_FILE"

  # Validate required keys
  local required=(DATABASE_TYPE DATABASE_NAME DATABASE_USER DATABASE_PASSWORD SERVER_HOST SERVER_PORT)
  local missing=()
  for k in "${required[@]}"; do
    if [[ -z "${CFG[$k]:-}" ]]; then missing+=("$k"); fi
  done
  if (( ${#missing[@]} > 0 )); then
    colour red "Missing required configuration keys: ${missing[*]}"
    exit 1
  fi

  show_config_summary
  if ! confirm; then
    colour yellow "Operation cancelled."
    exit 0
  fi

  local dtype
  dtype="$(echo -n "${CFG[DATABASE_TYPE]}" | tr '[:upper:]' '[:lower:]')"
  local success="false"
  case "$dtype" in
    postgres) initialize_postgres && success="true" ;;
    mysql)    initialize_mysql    && success="true" ;;
    mongodb)  initialize_mongo    && success="true" ;;
    *) colour red "Unsupported database type: ${CFG[DATABASE_TYPE]}"; exit 1 ;;
  esac

  if [[ "$success" == "true" ]]; then
    printf "\n"
    colour green "Database setup completed successfully!"
    test_database_setup

    printf "\n%s\n" "$(colour magenta '=== Connection Information ===')"
    echo  "Database: ${CFG[DATABASE_NAME]}"
    echo  "Username: ${CFG[DATABASE_USER]}"
    echo  "Password: [HIDDEN]"
    echo  "Host:     ${CFG[SERVER_HOST]}"
    echo  "Port:     ${CFG[SERVER_PORT]}"
    colour magenta "============================="
  else
    colour red "Database setup failed!"
    exit 1
  fi
}

main "$@"
