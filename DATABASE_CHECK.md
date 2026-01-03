# 🔍 How to Check if Data is Stored in Supabase

## Quick Check

### Step 1: Check Your Current Mode

Your app can run in two modes:
- **Demo Mode** (`NEXT_PUBLIC_DEMO_MODE=true`) → Data stored in **localStorage** (browser)
- **Database Mode** (`NEXT_PUBLIC_DEMO_MODE=false`) → Data stored in **Supabase**

### Step 2: Check Supabase Dashboard

1. **Go to:** https://supabase.com/dashboard/project/fhqxclzufopfewjyqzeg

2. **Click "Table Editor"** in the left sidebar

3. **Check these tables:**
   - **users** - Should show all registered users
   - **jobs** - Should show all posted jobs  
   - **applications** - Should show all job applications

### Step 3: Check Authentication Users

1. **Click "Authentication"** → **"Users"**
2. You should see all registered users here

---

## If Demo Mode is Enabled

If `NEXT_PUBLIC_DEMO_MODE=true`:
- ❌ Data is **NOT** stored in Supabase
- ✅ Data is stored in **localStorage** (browser only)
- To check: Open browser DevTools → Application → Local Storage → `cityworks_user`

## If Database Mode is Enabled

If `NEXT_PUBLIC_DEMO_MODE=false`:
- ✅ Data **IS** stored in Supabase
- Check the Table Editor to see your data

---

## Quick Test

1. **Sign up** as a new user in your app
2. **Check Supabase Table Editor** → `users` table
3. If you see your user → ✅ Database is working!
4. If empty → Check if demo mode is enabled

---

## Direct Database Query

Run this in **Supabase SQL Editor**:

```sql
-- Check all users
SELECT * FROM users ORDER BY created_at DESC;

-- Check all jobs
SELECT * FROM jobs ORDER BY created_at DESC;

-- Check all applications
SELECT * FROM applications ORDER BY applied_at DESC;

-- Count records
SELECT 
  (SELECT COUNT(*) FROM users) as total_users,
  (SELECT COUNT(*) FROM jobs) as total_jobs,
  (SELECT COUNT(*) FROM applications) as total_applications;
```

---

## Troubleshooting

**If no data appears:**
1. Make sure you ran the SQL schema (`supabase/schema.sql`)
2. Check that `NEXT_PUBLIC_DEMO_MODE=false` in `.env.local`
3. Restart your server after changing `.env.local`
4. Check browser console for errors

**If tables don't exist:**
- Go to SQL Editor and run `supabase/schema.sql`

