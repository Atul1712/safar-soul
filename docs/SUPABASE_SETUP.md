# SafarSoul - Supabase Backend Setup Guide

This guide will help you set up the Supabase backend for the SafarSoul travel application.

## Prerequisites

- Supabase account ([sign up here](https://supabase.com))
- Node.js 18+ installed
- Git installed

## Step 1: Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Fill in project details:
   - **Name**: SafarSoul
   - **Database Password**: (choose a strong password and save it)
   - **Region**: Choose closest to your users
4. Click "Create new project"
5. Wait for the project to be ready (2-3 minutes)

## Step 2: Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

## Step 3: Update Environment Variables

1. Open `.env.local` in your project root
2. Update with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Run Database Migrations

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Run the following SQL files in order:

### 4.1 Create Database Schema
- Open `supabase/migrations/001_schema.sql`
- Copy all the content
- Paste into Supabase SQL Editor
- Click **Run** button
- You should see: "Database schema created successfully!"

### 4.2 Set Up Security Policies
- Open `supabase/migrations/002_rls_policies.sql`
- Copy all the content
- Paste into Supabase SQL Editor
- Click **Run** button
- You should see: "RLS policies created successfully!"

### 4.3 Insert Sample Data (Optional)
- Open `supabase/migrations/003_sample_data.sql`
- Copy all the content
- Paste into Supabase SQL Editor
- Click **Run** button
- You should see: "Sample data inserted successfully!"

## Step 5: Create Storage Buckets

1. In Supabase dashboard, go to **Storage**
2. Click **New bucket**
3. Create the following buckets:

### Bucket 1: package-images
- **Name**: `package-images`
- **Public bucket**: ✅ Yes
- Click **Create bucket**

### Bucket 2: blog-images
- **Name**: `blog-images`
- **Public bucket**: ✅ Yes
- Click **Create bucket**

### Bucket 3: general-assets
- **Name**: `general-assets`
- **Public bucket**: ✅ Yes
- Click **Create bucket**

## Step 6: Create Admin User

1. In Supabase dashboard, go to **Authentication** → **Users**
2. Click **Add user** → **Create new user**
3. Fill in:
   - **Email**: your-admin-email@example.com
   - **Password**: (choose a strong password)
   - **Auto Confirm User**: ✅ Yes
4. Click **Create user**

### 6.1 Set Admin Role
1. Go to **SQL Editor**
2. Run this query (replace with your admin email):

```sql
UPDATE auth.users
SET raw_user_meta_data = jsonb_set(
  COALESCE(raw_user_meta_data, '{}'::jsonb),
  '{role}',
  '"admin"'
)
WHERE email = 'your-admin-email@example.com';
```

## Step 7: Install Required Dependencies

Run the following command in your project root:

```bash
npm install @supabase/auth-helpers-nextjs @supabase/supabase-js
```

## Step 8: Test the Setup

1. Start your development server:
```bash
npm run dev
```

2. Visit `http://localhost:3000/packages`
   - You should see packages loaded from Supabase (if you ran sample data)
   - If you see "Using demo data", check your environment variables

3. Visit `http://localhost:3000/admin/login`
   - Log in with your admin credentials
   - You should be redirected to the admin dashboard

## Troubleshooting

### Issue: "Using demo data - Supabase connection not available"
**Solution**: 
- Check that `.env.local` has correct values
- Restart your dev server after updating `.env.local`
- Verify your Supabase project URL and anon key

### Issue: "Cannot read properties of null"
**Solution**:
- Make sure you ran all migration files in order
- Check that RLS policies are enabled
- Verify tables exist in **Database** → **Tables**

### Issue: "403 Forbidden" when uploading images
**Solution**:
- Make sure storage buckets are set to **Public**
- Check bucket names match exactly: `package-images`, `blog-images`, `general-assets`

### Issue: Cannot log in to admin
**Solution**:
- Verify user exists in **Authentication** → **Users**
- Make sure you ran the SQL query to set admin role
- Check that `raw_user_meta_data` contains `{"role": "admin"}`

## Next Steps

Now that your backend is set up, you can:

1. **Access Admin Dashboard**: `http://localhost:3000/admin`
2. **Create Packages**: Add new travel packages through the admin interface
3. **Manage Content**: Create blog posts, view bookings, manage contacts
4. **Customize**: Modify the schema or add new features as needed

## Important Security Notes

- ✅ Never commit `.env.local` to Git
- ✅ Use strong passwords for admin accounts
- ✅ Enable 2FA on your Supabase account
- ✅ Regularly backup your database
- ✅ Monitor API usage in Supabase dashboard

## Support

For issues or questions:
1. Check the [Implementation Plan](./IMPLEMENTATION_PLAN.md)
2. Review Supabase documentation: https://supabase.com/docs
3. Check Next.js documentation: https://nextjs.org/docs

---

**Setup Complete!** 🎉

Your SafarSoul backend is now ready. You can start managing your travel packages, blog posts, and bookings through the admin dashboard.
