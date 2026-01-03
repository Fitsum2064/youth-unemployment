/**
 * Check if data is being stored in Supabase
 * Run with: npx ts-node --compiler-options {"module":"CommonJS"} scripts/check-database.ts
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fhqxclzufopfewjyqzeg.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_q3VjXCj9i9ZudGnsKTpRyw_Wg46xSgN'

console.log('🔍 Checking Supabase Database...\n')
console.log('URL:', supabaseUrl)
console.log('Key:', supabaseKey.substring(0, 20) + '...\n')

async function checkDatabase() {
  try {
    // Check users table
    console.log('📊 Checking users table...')
    const usersResponse = await fetch(`${supabaseUrl}/rest/v1/users?select=*`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
      }
    })

    if (usersResponse.ok) {
      const users = await usersResponse.json()
      console.log(`✅ Found ${users.length} users in database:`)
      users.forEach((user: any, i: number) => {
        console.log(`  ${i + 1}. ${user.name} (${user.role}) - ${user.email || 'No email'}`)
        console.log(`     City: ${user.city}, Skills: ${user.skills?.length || 0}`)
      })
    } else {
      const error = await usersResponse.text()
      console.log('❌ Error fetching users:', error)
    }

    // Check jobs table
    console.log('\n📊 Checking jobs table...')
    const jobsResponse = await fetch(`${supabaseUrl}/rest/v1/jobs?select=*`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
      }
    })

    if (jobsResponse.ok) {
      const jobs = await jobsResponse.json()
      console.log(`✅ Found ${jobs.length} jobs in database:`)
      jobs.forEach((job: any, i: number) => {
        console.log(`  ${i + 1}. ${job.title} - ${job.city}, ${job.neighborhood}`)
        console.log(`     Pay: $${job.pay}/${job.pay_type}, Status: ${job.status}`)
      })
    } else {
      const error = await jobsResponse.text()
      console.log('❌ Error fetching jobs:', error)
    }

    // Check applications table
    console.log('\n📊 Checking applications table...')
    const appsResponse = await fetch(`${supabaseUrl}/rest/v1/applications?select=*`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
      }
    })

    if (appsResponse.ok) {
      const apps = await appsResponse.json()
      console.log(`✅ Found ${apps.length} applications in database:`)
      apps.forEach((app: any, i: number) => {
        console.log(`  ${i + 1}. Application ${app.id.substring(0, 8)}... - Status: ${app.status}`)
      })
    } else {
      const error = await appsResponse.text()
      console.log('❌ Error fetching applications:', error)
    }

    console.log('\n✅ Database check complete!')
  } catch (error) {
    console.error('❌ Error:', error)
  }
}

checkDatabase()

