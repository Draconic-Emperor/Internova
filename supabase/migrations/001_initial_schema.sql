-- Internova Database Schema
-- Kenya's Career Launch Platform
-- PostgreSQL via Supabase

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- =====================================================
-- ENUMS
-- =====================================================
CREATE TYPE user_role AS ENUM ('student', 'employer', 'institution', 'admin');
CREATE TYPE opportunity_type AS ENUM ('attachment', 'internship', 'graduate_trainee', 'apprenticeship', 'entry_level');
CREATE TYPE work_mode AS ENUM ('onsite', 'remote', 'hybrid');
CREATE TYPE application_status AS ENUM ('submitted', 'viewed', 'shortlisted', 'interview', 'accepted', 'rejected', 'withdrawn');
CREATE TYPE payment_status AS ENUM ('unpaid', 'paid', 'stipend');
CREATE TYPE verification_status AS ENUM ('pending', 'verified', 'rejected');
CREATE TYPE notification_type AS ENUM ('application', 'message', 'system', 'opportunity', 'badge');

-- =====================================================
-- PROFILES (extends auth.users)
-- =====================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'student',
  county TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- STUDENTS
-- =====================================================
CREATE TABLE students (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  institution_id UUID,
  course TEXT,
  year_of_study INTEGER CHECK (year_of_study BETWEEN 1 AND 6),
  graduation_year INTEGER,
  student_id_number TEXT,
  bio TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  portfolio_url TEXT,
  personal_website TEXT,
  cv_url TEXT,
  profile_completion INTEGER DEFAULT 0 CHECK (profile_completion BETWEEN 0 AND 100),
  is_verified BOOLEAN DEFAULT false,
  verification_status verification_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- EMPLOYERS
-- =====================================================
CREATE TABLE employers (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  company_slug TEXT UNIQUE,
  logo_url TEXT,
  description TEXT,
  website TEXT,
  industry TEXT,
  company_size TEXT,
  founded_year INTEGER,
  headquarters_county TEXT,
  social_linkedin TEXT,
  social_twitter TEXT,
  social_facebook TEXT,
  is_verified BOOLEAN DEFAULT false,
  verification_status verification_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- INSTITUTIONS
-- =====================================================
CREATE TABLE institutions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('university', 'polytechnic', 'tvet', 'college')),
  county TEXT,
  logo_url TEXT,
  website TEXT,
  description TEXT,
  contact_email TEXT,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add FK after institutions exists
ALTER TABLE students
  ADD CONSTRAINT students_institution_id_fkey
  FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL;

-- Institution admins
CREATE TABLE institution_admins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  institution_id UUID NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'admin',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(institution_id, user_id)
);

-- =====================================================
-- SKILLS & CERTIFICATIONS
-- =====================================================
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE student_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  proficiency TEXT CHECK (proficiency IN ('beginner', 'intermediate', 'advanced', 'expert')),
  UNIQUE(student_id, skill_id)
);

CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  issuer TEXT,
  issue_date DATE,
  expiry_date DATE,
  credential_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  technologies TEXT[],
  project_url TEXT,
  github_url TEXT,
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- OPPORTUNITIES
-- =====================================================
CREATE TABLE opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID NOT NULL REFERENCES employers(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT NOT NULL,
  requirements TEXT,
  responsibilities TEXT,
  opportunity_type opportunity_type NOT NULL,
  industry TEXT,
  county TEXT,
  location TEXT,
  work_mode work_mode DEFAULT 'onsite',
  duration_months INTEGER,
  stipend_amount DECIMAL(12, 2),
  currency TEXT DEFAULT 'KES',
  payment_status payment_status DEFAULT 'unpaid',
  slots INTEGER DEFAULT 1,
  applications_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  deadline DATE,
  start_date DATE,
  required_skills TEXT[],
  preferred_courses TEXT[],
  min_year_of_study INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  closed_at TIMESTAMPTZ
);

-- =====================================================
-- APPLICATIONS
-- =====================================================
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  status application_status DEFAULT 'submitted',
  cover_letter TEXT,
  match_score INTEGER CHECK (match_score BETWEEN 0 AND 100),
  employer_notes TEXT,
  applied_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(opportunity_id, student_id)
);

CREATE TABLE application_status_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  application_id UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  status application_status NOT NULL,
  notes TEXT,
  changed_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- MESSAGING
-- =====================================================
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE conversation_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  last_read_at TIMESTAMPTZ,
  UNIQUE(conversation_id, user_id)
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- NOTIFICATIONS
-- =====================================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  link TEXT,
  is_read BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- BADGES / GAMIFICATION
-- =====================================================
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  criteria TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE student_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, badge_id)
);

-- =====================================================
-- ANALYTICS
-- =====================================================
CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  event_type TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- AUDIT LOGS
-- =====================================================
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  action TEXT NOT NULL,
  table_name TEXT,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- INDEXES
-- =====================================================
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_county ON profiles(county);
CREATE INDEX idx_students_institution ON students(institution_id);
CREATE INDEX idx_students_graduation ON students(graduation_year);
CREATE INDEX idx_employers_industry ON employers(industry);
CREATE INDEX idx_employers_county ON employers(headquarters_county);
CREATE INDEX idx_opportunities_type ON opportunities(opportunity_type);
CREATE INDEX idx_opportunities_county ON opportunities(county);
CREATE INDEX idx_opportunities_industry ON opportunities(industry);
CREATE INDEX idx_opportunities_active ON opportunities(is_active) WHERE is_active = true;
CREATE INDEX idx_opportunities_employer ON opportunities(employer_id);
CREATE INDEX idx_opportunities_deadline ON opportunities(deadline);
CREATE INDEX idx_applications_student ON applications(student_id);
CREATE INDEX idx_applications_opportunity ON applications(opportunity_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_skills_name_trgm ON skills USING gin (name gin_trgm_ops);
CREATE INDEX idx_opportunities_title_trgm ON opportunities USING gin (title gin_trgm_ops);

-- =====================================================
-- UPDATED_AT TRIGGER
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER students_updated_at BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER employers_updated_at BEFORE UPDATE ON employers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER opportunities_updated_at BEFORE UPDATE ON opportunities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER applications_updated_at BEFORE UPDATE ON applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =====================================================
-- PROFILE CREATION ON SIGNUP
-- =====================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'student')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- RLS POLICIES
-- =====================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE employers ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE institution_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversation_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Students
CREATE POLICY "Students are viewable by authenticated users"
  ON students FOR SELECT TO authenticated USING (true);
CREATE POLICY "Students can insert own record"
  ON students FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Students can update own record"
  ON students FOR UPDATE USING (auth.uid() = id);

-- Employers
CREATE POLICY "Employers are viewable by everyone"
  ON employers FOR SELECT USING (true);
CREATE POLICY "Employers can insert own record"
  ON employers FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Employers can update own record"
  ON employers FOR UPDATE USING (auth.uid() = id);

-- Institutions
CREATE POLICY "Institutions are viewable by everyone"
  ON institutions FOR SELECT USING (true);

-- Opportunities
CREATE POLICY "Active opportunities are public"
  ON opportunities FOR SELECT USING (is_active = true OR employer_id = auth.uid());
CREATE POLICY "Employers can manage own opportunities"
  ON opportunities FOR ALL USING (employer_id = auth.uid());

-- Applications
CREATE POLICY "Students can view own applications"
  ON applications FOR SELECT USING (student_id = auth.uid());
CREATE POLICY "Employers can view applications to their opportunities"
  ON applications FOR SELECT USING (
    EXISTS (SELECT 1 FROM opportunities o WHERE o.id = opportunity_id AND o.employer_id = auth.uid())
  );
CREATE POLICY "Students can create applications"
  ON applications FOR INSERT WITH CHECK (student_id = auth.uid());
CREATE POLICY "Students and employers can update applications"
  ON applications FOR UPDATE USING (
    student_id = auth.uid() OR
    EXISTS (SELECT 1 FROM opportunities o WHERE o.id = opportunity_id AND o.employer_id = auth.uid())
  );

-- Notifications
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE USING (user_id = auth.uid());

-- Messages
CREATE POLICY "Participants can view conversations"
  ON conversation_participants FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Participants can view messages"
  ON messages FOR SELECT USING (
    EXISTS (SELECT 1 FROM conversation_participants cp WHERE cp.conversation_id = messages.conversation_id AND cp.user_id = auth.uid())
  );
CREATE POLICY "Participants can send messages"
  ON messages FOR INSERT WITH CHECK (
    sender_id = auth.uid() AND
    EXISTS (SELECT 1 FROM conversation_participants cp WHERE cp.conversation_id = conversation_id AND cp.user_id = auth.uid())
  );

-- Skills public
CREATE POLICY "Skills are public" ON skills FOR SELECT USING (true);
CREATE POLICY "Badges are public" ON badges FOR SELECT USING (true);

-- Student skills/certs/projects
CREATE POLICY "Student skills viewable" ON student_skills FOR SELECT TO authenticated USING (true);
CREATE POLICY "Own student skills manage" ON student_skills FOR ALL USING (student_id = auth.uid());
CREATE POLICY "Own certifications manage" ON certifications FOR ALL USING (student_id = auth.uid());
CREATE POLICY "Own projects manage" ON projects FOR ALL USING (student_id = auth.uid());
CREATE POLICY "Student badges viewable" ON student_badges FOR SELECT TO authenticated USING (true);

-- Seed badges
INSERT INTO badges (name, description, icon, criteria) VALUES
  ('Complete Profile', 'Completed your student profile', 'user-check', 'profile_completion >= 100'),
  ('First Application', 'Submitted your first application', 'send', 'applications_count >= 1'),
  ('First Interview', 'Got shortlisted for an interview', 'calendar', 'status = interview'),
  ('Attachment Secured', 'Successfully secured an attachment', 'award', 'status = accepted AND type = attachment'),
  ('Job Offer Received', 'Received a job offer', 'briefcase', 'status = accepted AND type = entry_level');

-- Seed common skills
INSERT INTO skills (name, category) VALUES
  ('JavaScript', 'Programming'),
  ('TypeScript', 'Programming'),
  ('Python', 'Programming'),
  ('React', 'Frontend'),
  ('Node.js', 'Backend'),
  ('SQL', 'Database'),
  ('Communication', 'Soft Skills'),
  ('Leadership', 'Soft Skills'),
  ('Project Management', 'Soft Skills'),
  ('Data Analysis', 'Analytics'),
  ('UI/UX Design', 'Design'),
  ('Digital Marketing', 'Marketing'),
  ('Accounting', 'Finance'),
  ('Nursing', 'Healthcare'),
  ('Electrical Engineering', 'Engineering'),
  ('Mechanical Engineering', 'Engineering'),
  ('Civil Engineering', 'Engineering'),
  ('Agriculture', 'Agriculture'),
  ('Hospitality', 'Hospitality'),
  ('Teaching', 'Education');
