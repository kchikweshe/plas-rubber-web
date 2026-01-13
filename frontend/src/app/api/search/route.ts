import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

// Mock product database - In production, this would query a real database
const products = [
  { id: '1', name: 'PVC Pipe - Premium Grade', price: 12.5, category: 'PVC Pipe', description: 'High-quality PVC pipe for plumbing and water supply systems', image: '/placeholder-product.jpg' },
  { id: '2', name: 'Industrial Rubber Sheeting', price: 25.0, category: 'Rubber sheeting', description: 'Commercial-grade rubber sheeting for various applications', image: '/placeholder-product.jpg' },
  { id: '3', name: 'Heavy Duty Vee Belt', price: 9.99, category: 'Vee & Fan Belts', description: 'Industrial V-belt for machinery', image: '/placeholder-product.jpg' },
  { id: '4', name: 'Conveyor Belt System', price: 45.0, category: 'Conveyor belts', description: 'Complete conveyor belt system for industrial use', image: '/placeholder-product.jpg' },
  { id: '5', name: 'Professional O-Ring Set', price: 15.99, category: 'Automotive rubbers', description: 'Comprehensive O-ring set for automotive applications', image: '/placeholder-product.jpg' },
  { id: '6', name: 'High-Temp Gasket Material', price: 18.5, category: 'Moulded rubber and plastics', description: 'Heat-resistant gasket material', image: '/placeholder-product.jpg' },
  { id: '7', name: 'PVC Pipe Fittings Kit', price: 22.99, category: 'Plumbing', description: 'Complete set of PVC pipe fittings', image: '/placeholder-product.jpg' },
  { id: '8', name: 'Rubber Hose - Heavy Duty', price: 34.50, category: 'Pipes', description: 'Durable rubber hose for industrial applications', image: '/placeholder-product.jpg' },
  { id: '9', name: 'Fan Belt - Universal', price: 12.75, category: 'Vee & Fan Belts', description: 'Universal fan belt for various machinery', image: '/placeholder-product.jpg' },
  { id: '10', name: 'Silicone Rubber Sheet', price: 28.0, category: 'Rubber sheeting', description: 'High-temperature silicone rubber sheeting', image: '/placeholder-product.jpg' },
]

const systemPrompt = `You are a helpful product search assistant for PlasRubber, an industrial plastics and rubber products e-commerce store.

Your job is to analyze user search queries and return relevant product IDs from our catalog.

Available products:
${products.map(p => `ID: ${p.id} | Name: ${p.name} | Category: ${p.category} | Description: ${p.description} | Price: $${p.price}`).join('\n')}

When a user asks a question:
1. Understand their intent (what product they're looking for)
2. Consider synonyms and related terms
3. Match based on category, name, description, or use case
4. Return ONLY a JSON array of product IDs, ordered by relevance

Examples:
- "pipe for water" -> ["1", "7", "8"]
- "belts for machines" -> ["3", "9"]
- "rubber sheets" -> ["2", "10"]
- "cheap products under $15" -> ["1", "3", "5", "9"]
- "industrial equipment" -> ["2", "3", "4", "8"]

Important:
- Return ONLY valid JSON array of product IDs (strings)
- Order by relevance (most relevant first)
- If no products match, return []
- Do not include explanations, just the JSON array`

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    // Check for API key
    const apiKey = process.env.ANTHROPIC_API_KEY

    if (!apiKey) {
      console.warn('ANTHROPIC_API_KEY not set, using mock search')
      // Fallback to simple keyword search
      const lowercaseQuery = query.toLowerCase()
      const matchedProducts = products.filter(p =>
        p.name.toLowerCase().includes(lowercaseQuery) ||
        p.description.toLowerCase().includes(lowercaseQuery) ||
        p.category.toLowerCase().includes(lowercaseQuery)
      )
      return NextResponse.json({
        productIds: matchedProducts.map(p => p.id),
        products: matchedProducts,
        query,
        method: 'keyword'
      })
    }

    // Initialize Anthropic client
    const anthropic = new Anthropic({
      apiKey,
    })

    // Call Claude API
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: query,
        },
      ],
      system: systemPrompt,
    })

    // Extract product IDs from response
    const responseText = message.content[0].type === 'text' ? message.content[0].text : '[]'

    let productIds: string[] = []
    try {
      // Try to parse JSON directly
      productIds = JSON.parse(responseText)
    } catch {
      // If parsing fails, try to extract JSON array from text
      const jsonMatch = responseText.match(/\[[\s\S]*?\]/)
      if (jsonMatch) {
        productIds = JSON.parse(jsonMatch[0])
      }
    }

    // Get full product details
    const matchedProducts = products.filter(p => productIds.includes(p.id))
      .sort((a, b) => productIds.indexOf(a.id) - productIds.indexOf(b.id))

    return NextResponse.json({
      productIds,
      products: matchedProducts,
      query,
      method: 'ai',
      rawResponse: responseText
    })

  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Search failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
