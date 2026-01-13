/**
 * Simple API Integration Test
 * Tests that the frontend can communicate with the Django backend
 */

const API_BASE_URL = 'http://localhost:8000/api'

async function testProductsEndpoint() {
  console.log('\n🧪 Testing Products API Endpoint...')

  try {
    const response = await fetch(`${API_BASE_URL}/products/`)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()

    console.log('✅ Products endpoint responding')
    console.log(`   - Total products: ${data.count}`)
    console.log(`   - Products returned: ${data.results.length}`)

    if (data.results.length > 0) {
      const firstProduct = data.results[0]
      console.log(`   - First product: "${firstProduct.name}" (ID: ${firstProduct.id})`)
    }

    return true
  } catch (error) {
    console.error('❌ Products endpoint failed:', error.message)
    return false
  }
}

async function testCategoriesEndpoint() {
  console.log('\n🧪 Testing Categories API Endpoint...')

  try {
    const response = await fetch(`${API_BASE_URL}/categories/`)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()

    console.log('✅ Categories endpoint responding')
    console.log(`   - Total categories: ${data.length}`)

    if (data.length > 0) {
      const firstCategory = data[0]
      console.log(`   - First category: "${firstCategory.name}" (ID: ${firstCategory.id})`)
    }

    return true
  } catch (error) {
    console.error('❌ Categories endpoint failed:', error.message)
    return false
  }
}

async function testSingleProductEndpoint() {
  console.log('\n🧪 Testing Single Product API Endpoint...')

  try {
    // First get a product ID
    const listResponse = await fetch(`${API_BASE_URL}/products/`)
    const listData = await listResponse.json()

    if (listData.results.length === 0) {
      console.log('⚠️  No products available to test single product endpoint')
      return true
    }

    const productId = listData.results[0].id
    const response = await fetch(`${API_BASE_URL}/products/${productId}/`)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const product = await response.json()

    console.log('✅ Single product endpoint responding')
    console.log(`   - Product: "${product.name}"`)
    console.log(`   - Price: $${product.price}`)
    console.log(`   - SKU: ${product.sku}`)

    return true
  } catch (error) {
    console.error('❌ Single product endpoint failed:', error.message)
    return false
  }
}

async function testProductFiltering() {
  console.log('\n🧪 Testing Product Filtering...')

  try {
    const response = await fetch(`${API_BASE_URL}/products/?is_featured=true`)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()

    console.log('✅ Product filtering working')
    console.log(`   - Featured products: ${data.count}`)

    return true
  } catch (error) {
    console.error('❌ Product filtering failed:', error.message)
    return false
  }
}

async function runTests() {
  console.log('🚀 Starting API Integration Tests')
  console.log('=' .repeat(50))

  const results = []

  results.push(await testProductsEndpoint())
  results.push(await testCategoriesEndpoint())
  results.push(await testSingleProductEndpoint())
  results.push(await testProductFiltering())

  console.log('\n' + '='.repeat(50))

  const passed = results.filter(r => r).length
  const total = results.length

  if (passed === total) {
    console.log(`\n✅ All tests passed! (${passed}/${total})`)
    console.log('\n🎉 API integration is working correctly!')
  } else {
    console.log(`\n⚠️  Some tests failed (${passed}/${total} passed)`)
    console.log('\nPlease check the errors above.')
  }
}

// Run tests
runTests().catch(console.error)
