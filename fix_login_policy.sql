-- Enable Row Level Security (RLS) on the table if not already enabled (usually is)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows everyone (public) to view profiles
-- This is necessary so the login page can look up the email associated with a phone number
-- BEFORE the user is logged in.

CREATE POLICY "Public profiles are viewable by everyone"
ON profiles FOR SELECT
TO public
USING (true);

-- Note: If you already have a policy with the same name, run this instead to drop it first:
-- DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
-- CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT TO public USING (true);
