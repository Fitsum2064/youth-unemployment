/**
 * Test Database Connection Script
 * Run with: npx ts-node --compiler-options {"module":"CommonJS"} scripts/test-db-connection.ts
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fhqxclzufopfewjyqzeg.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_q3VjXCj9i9ZudGnsKTpRyw_Wg46xSgN'

console.log('🔍 Testing Supabase Connection...')
console.log('URL:', supabaseUrl)
console.log('Key:', supabaseKey.substring(0, 20) + '...')

async function testConnection() {
  try {
    // Test 1: Check if tables exist
    const response = await fetch(`${supabaseUrl}/rest/v1/`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`
      }
    })

    console.log('\n✅ Connection Status:', response.status)
    
    if (response.ok) {
      console.log('✅ Database is accessible!')
      
      // Test 2: Try to query users table
      const usersResponse = await fetch(`${supabaseUrl}/rest/v1/users?select=count`, {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Prefer': 'count=exact'
        }
      })
      
      if (usersResponse.ok) {
        const count = usersResponse.headers.get('content-range')?.split('/')[1] || '0'
        console.log('✅ Users table exists!')
        console.log(`📊 Total users: ${count}`)
      } else {
        console.log('⚠️  Users table might not exist yet')
        console.log('   Run the SQL schema in Supabase SQL Editor')
      }
    } else {
      console.log('❌ Connection failed')
      const text = await response.text()
      console.log('Error:', text)
    }
  } catch (error) {
    console.log('❌ Connection error:', error)
  }
}

testConnection()

