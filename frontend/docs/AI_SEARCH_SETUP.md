# AI-Powered Natural Language Search - Setup Guide

## Overview

PlasRubber now features an AI-powered natural language search using **Claude 3.5 Sonnet** via the Anthropic API. Users can search for products using natural language queries like "I need pipes for water supply" or "show me cheap rubber products under $30".

## Architecture

### Components

1. **Search Page** (`/search`)
   - Beautiful UI with natural language input
   - Example queries to guide users
   - Real-time AI-powered search results
   - Fallback to keyword search if API key not configured

2. **API Route** (`/api/search`)
   - Next.js API route handling search requests
   - Integration with Anthropic Claude API
   - Intelligent product matching
   - Graceful fallback to keyword search

3. **AI Integration**
   - Uses Claude 3.5 Sonnet model
   - Custom system prompt for product catalog
   - JSON-based response parsing
   - Relevance-based result ordering

## Setup Instructions

### 1. Install Dependencies

Dependencies are already installed:
```bash
npm install @anthropic-ai/sdk zod
```

### 2. Get Anthropic API Key

1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-ant-`)

### 3. Configure Environment Variables

Create a `.env.local` file in the `frontend` directory:

```bash
# frontend/.env.local
ANTHROPIC_API_KEY=sk-ant-your-api-key-here
```

**Important:**
- Never commit `.env.local` to git
- The `.env.example` file is provided as a template
- Without an API key, the search falls back to keyword matching

### 4. Restart Development Server

After adding the API key:

```bash
npm run dev
```

## How It Works

### User Flow

1. **User navigates to Search page**
   - Click "AI Search" in navbar (blue highlighted link with lightbulb icon)
   - Or visit `/search` directly

2. **User enters natural language query**
   - Examples:
     - "pipes for water supply"
     - "belts for industrial machines"
     - "cheap products under $20"
     - "automotive rubber parts"

3. **AI processes the query**
   - Query sent to `/api/search` endpoint
   - Claude analyzes intent and context
   - Matches against product catalog
   - Returns ranked product IDs

4. **Results displayed**
   - Products shown in clean grid layout
   - Sorted by relevance
   - Shows method used (AI vs Keyword)
   - Can clear and search again

### API Endpoint Details

**Endpoint:** `POST /api/search`

**Request:**
```json
{
  "query": "pipes for water"
}
```

**Response (Success):**
```json
{
  "productIds": ["1", "7", "8"],
  "products": [
    {
      "id": "1",
      "name": "PVC Pipe - Premium Grade",
      "price": 12.5,
      "category": "PVC Pipe",
      "description": "High-quality PVC pipe...",
      "image": "/placeholder-product.jpg"
    }
  ],
  "query": "pipes for water",
  "method": "ai",
  "rawResponse": "[\"1\", \"7\", \"8\"]"
}
```

**Response (Fallback - No API Key):**
```json
{
  "productIds": ["1", "7"],
  "products": [...],
  "query": "pipes for water",
  "method": "keyword"
}
```

### System Prompt

The AI is configured with a custom system prompt that:
- Knows the complete product catalog
- Understands product relationships
- Handles synonyms and related terms
- Considers price ranges
- Matches by category, name, description, or use case
- Returns results in JSON format

## Product Catalog

Currently includes 10 products:

| ID | Name | Category | Price |
|----|------|----------|-------|
| 1 | PVC Pipe - Premium Grade | PVC Pipe | $12.50 |
| 2 | Industrial Rubber Sheeting | Rubber sheeting | $25.00 |
| 3 | Heavy Duty Vee Belt | Vee & Fan Belts | $9.99 |
| 4 | Conveyor Belt System | Conveyor belts | $45.00 |
| 5 | Professional O-Ring Set | Automotive rubbers | $15.99 |
| 6 | High-Temp Gasket Material | Moulded rubber and plastics | $18.50 |
| 7 | PVC Pipe Fittings Kit | Plumbing | $22.99 |
| 8 | Rubber Hose - Heavy Duty | Pipes | $34.50 |
| 9 | Fan Belt - Universal | Vee & Fan Belts | $12.75 |
| 10 | Silicone Rubber Sheet | Rubber sheeting | $28.00 |

## Features

### ✨ Key Features

1. **Natural Language Understanding**
   - Understands user intent
   - Handles various phrasings
   - Considers context and synonyms

2. **Smart Matching**
   - Category-based matching
   - Price range filtering
   - Use-case understanding
   - Relevance ranking

3. **Beautiful UI**
   - Google Material Design inspired
   - Example queries for guidance
   - Loading states with animations
   - Clear search indicators

4. **Graceful Fallback**
   - Works without API key (keyword search)
   - Error handling
   - User-friendly error messages

5. **Performance**
   - Fast API responses
   - Optimized Claude model (3.5 Sonnet)
   - Client-side caching possible

## Usage Examples

### Example Queries

**By Category:**
- "show me PVC pipes"
- "rubber sheets for flooring"
- "conveyor belt equipment"

**By Use Case:**
- "I need parts for plumbing"
- "materials for automotive repair"
- "industrial machinery belts"

**By Price:**
- "cheap products under $15"
- "show me items under $20"
- "expensive industrial equipment"

**By Description:**
- "high temperature resistant materials"
- "heavy duty rubber products"
- "professional grade equipment"

## Development

### Adding New Products

Edit the `products` array in `/api/search/route.ts`:

```typescript
const products = [
  {
    id: '11',
    name: 'New Product Name',
    price: 29.99,
    category: 'Category Name',
    description: 'Detailed product description',
    image: '/path/to/image.jpg'
  },
  // ... existing products
]
```

The AI will automatically include it in search results.

### Customizing System Prompt

Modify the `systemPrompt` in `/api/search/route.ts`:

```typescript
const systemPrompt = `
You are a helpful product search assistant...

Available products:
${products.map(p => `...`).join('\n')}

Instructions:
1. Your custom instruction
2. Another instruction
...
`
```

### Adjusting AI Model

Change the model in the API call:

```typescript
const message = await anthropic.messages.create({
  model: 'claude-3-5-sonnet-20241022', // or 'claude-3-opus-20240229'
  max_tokens: 1024,
  // ...
})
```

**Available Models:**
- `claude-3-5-sonnet-20241022` (Recommended - best balance)
- `claude-3-opus-20240229` (Most capable, slower)
- `claude-3-haiku-20240307` (Fastest, less capable)

## Production Considerations

### 1. Database Integration

Replace the mock product array with real database queries:

```typescript
// Instead of const products = [...]
const products = await db.products.findMany({
  select: {
    id: true,
    name: true,
    price: true,
    category: true,
    description: true,
    image: true
  }
})
```

### 2. Caching

Implement caching to reduce API costs:

```typescript
import { Redis } from '@upstash/redis'

const redis = new Redis({ url: process.env.REDIS_URL })

// Cache search results
const cacheKey = `search:${query}`
const cached = await redis.get(cacheKey)

if (cached) return cached

// ... perform search ...

await redis.setex(cacheKey, 3600, results) // 1 hour cache
```

### 3. Rate Limiting

Add rate limiting to prevent abuse:

```typescript
import { Ratelimit } from '@upstash/ratelimit'

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, '1 m') // 10 requests per minute
})

const { success } = await ratelimit.limit(clientIp)
if (!success) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
```

### 4. Error Tracking

Add error monitoring:

```typescript
import * as Sentry from '@sentry/nextjs'

try {
  // ... search logic ...
} catch (error) {
  Sentry.captureException(error)
  // ... error handling ...
}
```

### 5. Analytics

Track search queries for insights:

```typescript
await db.searchAnalytics.create({
  data: {
    query,
    resultsCount: products.length,
    method: 'ai',
    timestamp: new Date()
  }
})
```

## Cost Estimation

### Anthropic API Pricing (as of 2024)

**Claude 3.5 Sonnet:**
- Input: $3 per million tokens
- Output: $15 per million tokens

**Average Search Cost:**
- System prompt: ~500 tokens
- User query: ~50 tokens
- Response: ~20 tokens
- **Total: ~$0.0024 per search**

**Monthly estimates:**
- 1,000 searches: ~$2.40
- 10,000 searches: ~$24
- 100,000 searches: ~$240

**Cost Optimization:**
- Use caching (reduces repeat queries)
- Implement keyword fallback (free)
- Batch similar queries
- Use Claude 3 Haiku for simple queries ($0.25/$1.25 per million tokens)

## Troubleshooting

### Search Returns Empty Results

**Check:**
1. API key is set correctly in `.env.local`
2. Products array contains relevant items
3. System prompt is properly formatted
4. Check browser console for errors

### API Returns 500 Error

**Possible causes:**
1. Invalid API key
2. Anthropic API is down
3. Rate limit exceeded
4. Malformed request

**Solution:**
Check server logs and verify API key

### Keyword Fallback Always Used

**Cause:** ANTHROPIC_API_KEY environment variable not set

**Solution:**
1. Create `.env.local` file
2. Add `ANTHROPIC_API_KEY=your-key`
3. Restart dev server

### Slow Response Times

**Optimizations:**
1. Reduce max_tokens (currently 1024)
2. Implement caching
3. Use faster model (Haiku)
4. Optimize system prompt length

## Security

### Best Practices

1. **Never expose API key:**
   - Keep in `.env.local`
   - Never commit to git
   - Use environment variables in production

2. **Validate user input:**
   - Sanitize search queries
   - Limit query length
   - Prevent injection attacks

3. **Rate limiting:**
   - Implement per-user limits
   - Protect against abuse
   - Monitor usage patterns

4. **Error handling:**
   - Don't expose internal errors
   - Log errors securely
   - Return user-friendly messages

## Future Enhancements

### Planned Features

1. **Search History**
   - Save user searches
   - Quick access to recent queries
   - Popular searches widget

2. **Filters Integration**
   - Combine AI search with filters
   - Price range filtering
   - Category refinement

3. **Voice Search**
   - Speech-to-text integration
   - Mobile-friendly voice input

4. **Multi-language Support**
   - Detect query language
   - Translate results
   - Localized responses

5. **Search Analytics Dashboard**
   - Most popular queries
   - Failed searches
   - Conversion tracking

## Resources

- [Anthropic API Documentation](https://docs.anthropic.com/)
- [Claude Model Pricing](https://www.anthropic.com/pricing)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Google Material Design](https://material.io/design)

## Support

For issues or questions:
1. Check this documentation
2. Review API logs
3. Test with example queries
4. Verify API key configuration
