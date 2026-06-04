-- STUDENTS
CREATE TABLE students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  matric_number TEXT UNIQUE NOT NULL,       
  full_name TEXT NOT NULL,
  email TEXT,
  department TEXT NOT NULL,
  faculty TEXT NOT NULL,
  level INTEGER NOT NULL,                   
  entry_year INTEGER NOT NULL,
  profile_photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  password_hash TEXT NOT NULL
);

-- COURSES
CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_code TEXT UNIQUE NOT NULL,         
  course_title TEXT NOT NULL,
  credit_units INTEGER NOT NULL,            
  level INTEGER NOT NULL,
  semester INTEGER NOT NULL,               
  department TEXT NOT NULL,
  is_compulsory BOOLEAN DEFAULT false
);

-- COURSE REGISTRATIONS
CREATE TABLE registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id),
  course_id uuid REFERENCES courses(id),
  semester INTEGER NOT NULL,
  session TEXT NOT NULL,                   
  status TEXT DEFAULT 'pending',           
  registered_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(student_id, course_id, session)
);

-- RESULTS / GRADES
CREATE TABLE results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id),
  course_id uuid REFERENCES courses(id),
  semester INTEGER NOT NULL,
  session TEXT NOT NULL,
  ca_score NUMERIC(5,2),                   
  exam_score NUMERIC(5,2),                 
  total_score NUMERIC(5,2) GENERATED ALWAYS AS (ca_score + exam_score) STORED,
  grade TEXT,                              
  grade_points NUMERIC(4,2),              
  remark TEXT,                             
  UNIQUE(student_id, course_id, session)
);

-- NOTIFICATIONS
CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info',               
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ADMIN USERS
CREATE TABLE admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'staff'               
);

-- Insert 1 super admin
-- Admin@1234 bcrypt hash: $2a$12$K.z/lW502e9S.Lq3VnNf.OJl3b/z.72u.mJ4Fm//m1H0Sj5oOM.kO
INSERT INTO admins (full_name, email, password_hash, role) VALUES ('Super Admin', 'admin@adun.edu.ng', '$2a$12$K.z/lW502e9S.Lq3VnNf.OJl3b/z.72u.mJ4Fm//m1H0Sj5oOM.kO', 'super_admin');

-- Insert 50 students (Passwords are bcrypt of 1234: $2a$12$V.oZJ9mY/2G8gR.GszpLyeL8G50o.A49X1gS3/dE1oDkU5H7P.G3y)
DO $$
DECLARE
    i INT;
    matric TEXT;
    lvl INT;
BEGIN
    FOR i IN 1..50 LOOP
        matric := 'ADUN|FS|COM|25|' || LPAD(i::TEXT, 3, '0');
        IF i <= 15 THEN
            lvl := 100;
        ELSIF i <= 30 THEN
            lvl := 200;
        ELSIF i <= 40 THEN
            lvl := 300;
        ELSE
            lvl := 400;
        END IF;

        INSERT INTO students (matric_number, full_name, email, department, faculty, level, entry_year, password_hash)
        VALUES (matric, 'Student ' || i, 'student' || i || '@adun.edu.ng', 'Computer Science', 'Science', lvl, 2021, '$2a$12$V.oZJ9mY/2G8gR.GszpLyeL8G50o.A49X1gS3/dE1oDkU5H7P.G3y');
    END LOOP;
END $$;

-- Insert courses
INSERT INTO courses (course_code, course_title, credit_units, level, semester, department, is_compulsory) VALUES
('CSC101', 'Introduction to Computing', 3, 100, 1, 'Computer Science', true),
('MTH101', 'General Mathematics I', 3, 100, 1, 'Computer Science', true),
('GST101', 'Use of English', 2, 100, 1, 'Computer Science', true),
('CSC102', 'Programming in C', 3, 100, 2, 'Computer Science', true),
('MTH102', 'General Mathematics II', 3, 100, 2, 'Computer Science', true),
('CSC201', 'Data Structures', 3, 200, 1, 'Computer Science', true),
('CSC202', 'Algorithms', 3, 200, 2, 'Computer Science', true),
('CSC301', 'Software Engineering', 3, 300, 1, 'Computer Science', true),
('CSC302', 'Database Systems', 3, 300, 2, 'Computer Science', true),
('CSC401', 'Artificial Intelligence', 3, 400, 1, 'Computer Science', false),
('CSC402', 'Project', 6, 400, 2, 'Computer Science', true);

-- Insert sample results for first student
DO $$
DECLARE
    s_id uuid;
    c_id uuid;
BEGIN
    SELECT id INTO s_id FROM students LIMIT 1;
    SELECT id INTO c_id FROM courses WHERE course_code = 'CSC101';
    INSERT INTO results (student_id, course_id, semester, session, ca_score, exam_score, grade, grade_points, remark)
    VALUES (s_id, c_id, 1, '2023/2024', 25, 60, 'A', 5.0, 'Pass');

    SELECT id INTO c_id FROM courses WHERE course_code = 'MTH101';
    INSERT INTO results (student_id, course_id, semester, session, ca_score, exam_score, grade, grade_points, remark)
    VALUES (s_id, c_id, 1, '2023/2024', 10, 20, 'F', 0.0, 'Fail');
END $$;
