-- Supabase Database Schema for Vista Butler Operations
-- Paste this in the Supabase SQL Editor

-- 1. Custom Types
CREATE TYPE user_role AS ENUM ('super_admin', 'operations_manager', 'butler', 'trainer');
CREATE TYPE delight_status AS ENUM ('pending', 'completed');
CREATE TYPE task_status AS ENUM ('pending', 'completed', 'delayed');
CREATE TYPE shift_type AS ENUM ('morning', 'afternoon', 'night', 'off');

-- 2. Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 3. Tables

-- Users table extending auth.users
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'butler',
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Properties/Villas
CREATE TABLE public.properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  location TEXT,
  manager_id UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User-Property Assignments (Many-to-Many)
CREATE TABLE public.user_properties (
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  property_id UUID REFERENCES public.properties(id) ON DELETE CASCADE,
  assigned_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, property_id)
);

-- Guest Delights
CREATE TABLE public.guest_delights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_name TEXT NOT NULL,
  property_id UUID REFERENCES public.properties(id),
  butler_id UUID REFERENCES public.users(id),
  category TEXT NOT NULL,
  status delight_status DEFAULT 'pending',
  notes TEXT,
  completion_timestamp TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Uploaded Photos
CREATE TABLE public.photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  record_id UUID NOT NULL, -- Generic reference to task, delight, etc.
  record_type TEXT NOT NULL, -- 'guest_delight', 'task', etc.
  url TEXT NOT NULL,
  uploaded_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Butler Huddles
CREATE TABLE public.huddles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  scheduled_for TIMESTAMPTZ NOT NULL,
  notes TEXT,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Huddle Attendance
CREATE TABLE public.huddle_attendance (
  huddle_id UUID REFERENCES public.huddles(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'present', -- 'present', 'absent'
  PRIMARY KEY (huddle_id, user_id)
);

-- Functional Trainings
CREATE TABLE public.trainings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  scheduled_for TIMESTAMPTZ NOT NULL,
  material_urls TEXT[], 
  trainer_id UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Training Attendance & Completion
CREATE TABLE public.training_participants (
  training_id UUID REFERENCES public.trainings(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  attended BOOLEAN DEFAULT false,
  certified BOOLEAN DEFAULT false,
  PRIMARY KEY (training_id, user_id)
);

-- Quizzes
CREATE TABLE public.quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  training_id UUID REFERENCES public.trainings(id),
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.quiz_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL, -- 'mcq', 'tf', 'short_answer'
  options JSONB, -- For MCQs
  correct_answer TEXT,
  points INTEGER DEFAULT 10
);

CREATE TABLE public.quiz_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID REFERENCES public.quizzes(id),
  user_id UUID REFERENCES public.users(id),
  score INTEGER,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rosters
CREATE TABLE public.rosters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id),
  property_id UUID REFERENCES public.properties(id),
  date DATE NOT NULL,
  shift shift_type NOT NULL,
  working_hours INTEGER,
  is_weekly_off BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Utilization Tasks
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  property_id UUID REFERENCES public.properties(id),
  assigned_to UUID REFERENCES public.users(id),
  status task_status DEFAULT 'pending',
  geo_lat DECIMAL,
  geo_lng DECIMAL,
  notes TEXT,
  completed_at TIMESTAMPTZ,
  approved_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Credentials Vault
CREATE TABLE public.credentials_vault (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES public.properties(id),
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- 'wifi', 'device', 'vendor', 'property'
  username TEXT,
  encrypted_password TEXT NOT NULL,
  notes TEXT,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Credential Access Logs
CREATE TABLE public.credential_access_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  credential_id UUID REFERENCES public.credentials_vault(id),
  user_id UUID REFERENCES public.users(id),
  accessed_at TIMESTAMPTZ DEFAULT NOW()
);


-- 4. Row Level Security (RLS) setup
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guest_delights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credentials_vault ENABLE ROW LEVEL SECURITY;

-- Creating some base RLS Policies (example)

-- Users can read their own data, Admins can read all
CREATE POLICY "Users can view their own profile" 
ON public.users FOR SELECT 
USING (auth.uid() = id);

-- Guest Delights: Butlers can insert and see their own, managers see property-wide.
CREATE POLICY "Butlers can read property guest delights" 
ON public.guest_delights FOR SELECT 
USING (true); -- For demo purposes, we allow read; in prod refine by property_id!

-- 5. Database Triggers (Update updated_at column)
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_guest_delights_modtime
BEFORE UPDATE ON public.guest_delights
FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER update_tasks_modtime
BEFORE UPDATE ON public.tasks
FOR EACH ROW EXECUTE FUNCTION update_modified_column();
