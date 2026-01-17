-- Run this in your Supabase SQL Editor to add the required columns

-- Add phone_number and address to profiles table
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS phone_number TEXT,
ADD COLUMN IF NOT EXISTS address TEXT;

-- Create an index for phone_number lookups (optional but recommended for login performance)
CREATE INDEX IF NOT EXISTS profiles_phone_number_idx ON profiles (phone_number);

-- Ensure profiles is publicly readable (or at least for auth purposes) so we can lookup email by phone
-- NOTE: Checking 'profiles' RLS policies is important.
-- If you have RLS enabled, you might need a policy like:
-- CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
