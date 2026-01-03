/**
 * Seed Script for CityWorks
 * 
 * This script populates the Supabase database with demo data.
 * Run with: npm run seed
 * 
 * Requirements:
 * - NEXT_PUBLIC_SUPABASE_URL in .env.local
 * - SUPABASE_SERVICE_ROLE_KEY in .env.local (get from Supabase Dashboard → Settings → API)
 * 
 * For demo mode, the app uses localStorage + demo-data.ts instead.
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials!')
  console.error('')
  console.error('Please set these in your .env.local file:')
  console.error('  NEXT_PUBLIC_SUPABASE_URL=your_supabase_url')
  console.error('  SUPABASE_SERVICE_ROLE_KEY=your_service_role_key')
  console.error('')
  console.error('Get your service role key from:')
  console.error('  Supabase Dashboard → Settings → API → service_role key')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Sample users to create
const sampleUsers = [
  {
    email: 'cafe@example.com',
    password: 'demo123456',
    name: 'Downtown Cafe',
    role: 'employer' as const,
    city: 'Addis Ababa',
    neighborhood: 'Downtown',
    skills: [],
    availability: null,
  },
  {
    email: 'petshop@example.com',
    password: 'demo123456',
    name: 'Marina Pet Shop',
    role: 'employer' as const,
    city: 'Addis Ababa',
    neighborhood: 'Marina',
    skills: [],
    availability: null,
  },
  {
    email: 'market@example.com',
    password: 'demo123456',
    name: 'Mission Market',
    role: 'employer' as const,
    city: 'Addis Ababa',
    neighborhood: 'Mission District',
    skills: [],
    availability: null,
  },
  {
    email: 'events@example.com',
    password: 'demo123456',
    name: 'SoMa Event Co',
    role: 'employer' as const,
    city: 'Addis Ababa',
    neighborhood: 'SoMa',
    skills: [],
    availability: null,
  },
  {
    email: 'alex@example.com',
    password: 'demo123456',
    name: 'Alex Johnson',
    role: 'youth' as const,
    city: 'Addis Ababa',
    neighborhood: 'Mission District',
    skills: ['Retail', 'Customer Service', 'Cashier'],
    availability: { days: ['Monday', 'Wednesday', 'Friday'], hours: 'Afternoon (12pm-6pm)' },
  },
  {
    email: 'sam@example.com',
    password: 'demo123456',
    name: 'Sam Rivera',
    role: 'youth' as const,
    city: 'Addis Ababa',
    neighborhood: 'SoMa',
    skills: ['Event Staff', 'Moving/Lifting', 'Helper'],
    availability: { days: ['Saturday', 'Sunday'], hours: 'Flexible' },
  },
]

async function seed() {
  console.log('🌱 Starting database seed...')
  console.log('')

  const userIds: Record<string, string> = {}

  // Step 1: Create auth users and profiles
  console.log('👤 Creating users...')
  for (const userData of sampleUsers) {
    try {
      // Try to create new auth user (will fail if user exists)
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: userData.email,
        password: userData.password,
        email_confirm: true, // Auto-confirm email
      })

      let userId: string | null = null

      if (authError) {
        // User might already exist, try to find them
        if (authError.message.includes('already registered') || authError.message.includes('already exists')) {
          // List users to find the existing one
          const { data: usersList } = await supabase.auth.admin.listUsers()
          const existingUser = usersList?.users.find(u => u.email === userData.email)
          
          if (existingUser) {
            userId = existingUser.id
            console.log(`  ⚠️  User ${userData.email} already exists, using existing account...`)
          } else {
            console.error(`  ❌ Failed to create user ${userData.email}:`, authError.message)
            continue
          }
        } else {
          console.error(`  ❌ Failed to create user ${userData.email}:`, authError.message)
          continue
        }
      } else if (authData?.user) {
        userId = authData.user.id
      }

      if (!userId) {
        console.error(`  ❌ No user ID found for ${userData.email}`)
        continue
      }

      userIds[userData.email] = userId

      // Create or update user profile
      const { error: profileError } = await supabase
        .from('users')
        .upsert({
          id: userId,
          name: userData.name,
          role: userData.role,
          city: userData.city,
          neighborhood: userData.neighborhood,
          skills: userData.skills,
          availability: userData.availability,
        }, { onConflict: 'id' })

      if (profileError) {
        console.error(`  ❌ Failed to create/update profile for ${userData.name}:`, profileError.message)
      } else {
        if (authData?.user) {
          console.log(`  ✓ Created ${userData.role}: ${userData.name} (${userData.email})`)
        } else {
          console.log(`  ✓ Updated profile for ${userData.name} (${userData.email})`)
        }
      }
    } catch (error: any) {
      console.error(`  ❌ Error creating user ${userData.email}:`, error.message)
    }
  }

  console.log('')

  // Step 2: Create jobs
  console.log('💼 Creating jobs...')
  const jobs = [
    {
      title: 'Weekend Barista Helper',
      description: 'Help serve coffee and maintain cleanliness during busy weekend hours. No experience needed - we will train you! Must be friendly and punctual.',
      city: 'Addis Ababa',
      neighborhood: 'Downtown',
      address: '123 Market St',
      latitude: 37.7897,
      longitude: -122.4000,
      skills_required: ['Customer Service', 'Food Service'],
      pay: 18,
      pay_type: 'hourly',
      employer_id: userIds['cafe@example.com'],
      status: 'open',
    },
    {
      title: 'Pet Store Assistant',
      description: 'Help customers, stock shelves, and care for animals. Must love pets! Part-time position, perfect for students.',
      city: 'Addis Ababa',
      neighborhood: 'Marina',
      address: '456 Chestnut St',
      latitude: 37.8024,
      longitude: -122.4368,
      skills_required: ['Pet Care', 'Customer Service', 'Stocking'],
      pay: 17,
      pay_type: 'hourly',
      employer_id: userIds['petshop@example.com'],
      status: 'open',
    },
    {
      title: 'Grocery Store Stocker',
      description: 'Stock shelves and help customers find products. Early morning shifts available. Great for early risers!',
      city: 'Addis Ababa',
      neighborhood: 'Mission District',
      address: '789 Valencia St',
      latitude: 37.7599,
      longitude: -122.4214,
      skills_required: ['Stocking', 'Moving/Lifting'],
      pay: 16,
      pay_type: 'hourly',
      employer_id: userIds['market@example.com'],
      status: 'open',
    },
    {
      title: 'Event Setup Crew',
      description: 'Help set up and tear down events. Flexible scheduling for various events throughout the week.',
      city: 'Addis Ababa',
      neighborhood: 'SoMa',
      address: '100 Brannan St',
      latitude: 37.7869,
      longitude: -122.3926,
      skills_required: ['Event Staff', 'Moving/Lifting', 'Helper'],
      pay: 150,
      pay_type: 'daily',
      employer_id: userIds['events@example.com'],
      status: 'open',
    },
    {
      title: 'Delivery Driver Helper',
      description: 'Assist with local deliveries. Must be able to lift up to 50lbs. Flexible hours available.',
      city: 'Addis Ababa',
      neighborhood: 'Mission District',
      address: '555 Mission St',
      latitude: 37.7606,
      longitude: -122.4194,
      skills_required: ['Delivery', 'Moving/Lifting'],
      pay: 20,
      pay_type: 'hourly',
      employer_id: userIds['market@example.com'],
      status: 'open',
    },
  ]

  const jobIds: string[] = []
  for (const job of jobs) {
    if (!job.employer_id) {
      console.error(`  ❌ Skipping job "${job.title}" - employer not found`)
      continue
    }

    try {
      const { data, error } = await supabase
        .from('jobs')
        .insert(job)
        .select('id')
        .single()

      if (error) {
        console.error(`  ❌ Failed to create job "${job.title}":`, error.message)
      } else {
        console.log(`  ✓ Created job: ${job.title}`)
        if (data?.id) {
          jobIds.push(data.id)
        }
      }
    } catch (error: any) {
      console.error(`  ❌ Error creating job "${job.title}":`, error.message)
    }
  }

  console.log('')

  // Step 3: Create sample applications
  console.log('📝 Creating sample applications...')
  if (jobIds.length > 0 && userIds['alex@example.com']) {
    const applications = [
      {
        job_id: jobIds[0], // Weekend Barista Helper
        user_id: userIds['alex@example.com'],
        status: 'pending',
      },
      {
        job_id: jobIds[2], // Grocery Store Stocker
        user_id: userIds['alex@example.com'],
        status: 'pending',
      },
    ]

    for (const app of applications) {
      try {
        const { error } = await supabase
          .from('applications')
          .insert(app)

        if (error) {
          if (error.code === '23505') {
            console.log(`  ⚠️  Application already exists (duplicate)`)
          } else {
            console.error(`  ❌ Failed to create application:`, error.message)
          }
        } else {
          console.log(`  ✓ Created application`)
        }
      } catch (error: any) {
        console.error(`  ❌ Error creating application:`, error.message)
      }
    }
  }

  console.log('')
  console.log('✅ Seed complete!')
  console.log('')
  console.log('📋 Sample Accounts Created:')
  console.log('')
  console.log('Employers:')
  console.log('  • cafe@example.com / demo123456')
  console.log('  • petshop@example.com / demo123456')
  console.log('  • market@example.com / demo123456')
  console.log('  • events@example.com / demo123456')
  console.log('')
  console.log('Youth:')
  console.log('  • alex@example.com / demo123456')
  console.log('  • sam@example.com / demo123456')
  console.log('')
  console.log('💡 You can now log in with any of these accounts!')
}

seed().catch((error) => {
  console.error('❌ Seed failed:', error)
  process.exit(1)
})

