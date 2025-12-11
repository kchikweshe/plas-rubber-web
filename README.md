# PlasRubber — Fullstack (Generated)

This repository contains a generated scaffold for PlasRubber:
- Frontend: Next.js + TypeScript + Tailwind (in `frontend/`)
- Backend: Django + Django REST Framework (in `backend/`)
- Services: PostgreSQL, Redis, SonarQube via Docker Compose
- CI: GitHub Actions workflows for frontend and backend, including SonarQube analysis stubs
- TDD: pytest for backend and Jest for frontend

This scaffold is opinionated and intended as a starting point. Update secrets and environment variables before deploying.

## Quick start (local)
1. Ensure Docker and Docker Compose are installed.
2. Run: `docker-compose up --build`
3. Frontend: http://localhost:3000
4. Backend API: http://localhost:8000/api/

