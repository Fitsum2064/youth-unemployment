# 🌱 Seed Sample Data to Supabase

This guide will help you populate your Supabase database with sample data to test if everything is working correctly.

## 📋 Prerequisites

1. **Supabase Project Setup**
   - You have a Supabase project created
   - You've run the SQL schema (`supabase/schema.sql`) in your Supabase SQL Editor

2. **Environment Variables**
   - Your `.env.local` file should have:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
     NEXT_PUBLIC_DEMO_MODE=false
     ```

## 🔑 Getting Your Service Role Key

The seed script needs the **Service Role Key** (not the anon key) to create auth users:

1. Go to your Supabase Dashboard
2. Click **Settings** → **API**
3. Find **service_role** key (it's a secret key - keep it safe!)
4. Copy it to your `.env.local` file as `SUPABASE_SERVICE_ROLE_KEY`

⚠️ **Important:** Never commit the service role key to git! It bypasses Row Level Security.

## 🚀 Running the Seed Script

1. **Install dependencies** (if you haven't already):
   ```bash
   npm install
   ```

2. **Install ts-node** (if not already installed):
   ```bash
   npm install --save-dev ts-node
   ```

3. **Run the seed script**:
   ```bash
   npm run seed
   ```

## ✅ What Gets Created

The seed script will create:

### 👥 Users (6 accounts)
- **4 Employers:**
  - `cafe@example.com` / `demo123456` - Downtown Cafe
  - `petshop@example.com` / `demo123456` - Marina Pet Shop
  - `market@example.com` / `demo123456` - Mission Market
  - `events@example.com` / `demo123456` - SoMa Event Co

- **2 Youth:**
  - `alex@example.com` / `demo123456` - Alex Johnson
  - `sam@example.com` / `demo123456` - Sam Rivera

### 💼 Jobs (5 jobs)
- Weekend Barista Helper
- Pet Store Assistant
- Grocery Store Stocker
- Event Setup Crew
- Delivery Driver Helper

### 📝 Applications (2 sample applications)
- Alex applied to Weekend Barista Helper
- Alex applied to Grocery Store Stocker

## 🔍 Verifying the Data

After running the seed script:

1. **Check Supabase Dashboard:**
   - Go to **Table Editor**
   - Check `users` table - should have 6 users
   - Check `jobs` table - should have 5 jobs
   - Check `applications` table - should have 2 applications

2. **Check Authentication:**
   - Go to **Authentication** → **Users**
   - Should see 6 users with their emails

3. **Test Login:**
   - Open your app
   - Try logging in with `alex@example.com` / `demo123456`
   - You should see the jobs and applications!

## 🛠️ Troubleshooting

### Error: "Missing Supabase credentials"
- Make sure your `.env.local` file has all required variables
- Restart your terminal after adding environment variables

### Error: "Failed to create user"
- Check that you're using the **service_role** key (not anon key)
- Make sure the email doesn't already exist
- Check Supabase dashboard for any errors

### Error: "Failed to create profile"
- Make sure you've run the SQL schema (`supabase/schema.sql`)
- Check that the `users` table exists

### Error: "Failed to create job" - "foreign key constraint"
- This means the employer user wasn't created properly
- Check the user creation step in the seed output
- Try running the seed script again (it will skip existing users)

### ts-node not found
```bash
npm install --save-dev ts-node
```

## 🔄 Running Seed Again

The seed script is **idempotent** - you can run it multiple times safely:
- Existing users will be skipped (not recreated)
- Existing jobs will be created again (you might get duplicates)
- To reset everything, delete data from Supabase Dashboard first

## 🎉 Success!

If you see:
```
✅ Seed complete!
📋 Sample Accounts Created:
...
```

Then your database is ready! You can now:
- Log in with any of the sample accounts
- See jobs in the youth dashboard
- Post new jobs as an employer
- Apply to jobs as a youth

