# School Portal System

A premium, full-stack university student portal built with Next.js 14, Supabase, and Tailwind CSS. The interface is inspired by high-end fintech dashboards — clean, fast, and highly responsive.

## Features
- **Student Dashboard:** Real-time GPA tracking, recent notifications, and course registration summaries.
- **Academic Results:** View semester-by-semester results and remarks.
- **Course Registration:** Seamless course selection with dynamic unit counting.
- **Dynamic Transcripts:** Printable academic transcripts with full history.

## Local Setup

1. **Clone the repository and install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Setup:**
   Create a \`.env.local\` file in the root directory and add your Supabase credentials:
   \`\`\`env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   \`\`\`

3. **Run the Development Server:**
   \`\`\`bash
   npm run dev
   \`\`\`
   Access the application at \`http://localhost:3000\`.

## Supabase Database Setup

1. Create a new Supabase project.
2. In the Supabase SQL Editor, run the contents of \`seed.sql\`.
3. The seed script inserts:
   - Tables (students, courses, registrations, results, notifications, admins)
   - 50 Seed Students (\`ADUN|FS|COM|25|001\` – \`/050\`)
   - 1 Admin Account (\`admin@adun.edu.ng\`)
   - Dummy course records and sample academic results.
4. **Storage Bucket:** Create a bucket called \`avatars\` for profile photos.
5. **RLS Policies:** You should enable Row Level Security for all tables so students can only SELECT rows where \`student_id = auth.uid()\`. Admins must use the Service Role key for all mutations via Next.js Server Actions.

## Default Credentials
- **Student Matrix Number:** \`ADUN|FS|COM|25|001\` (001 up to 050)
- **Student Password:** \`1234\`
- **Admin Email:** \`admin@adun.edu.ng\`
- **Admin Password:** \`Admin@1234\`

> **Note:** We use a custom login flow without Supabase's default email auth for students, utilizing the \`matric_number\` and custom \`password_hash\` check.

## CGPA Calculation Engine
Located in \`lib/cgpa.ts\`. The portal uses a 5.0 grading scale:
- **A (70-100):** 5.0 Points
- **B (60-69):** 4.0 Points
- **C (50-59):** 3.0 Points
- **D (45-49):** 2.0 Points
- **E (40-44):** 1.0 Point
- **F (0-39):** 0.0 Points

**Calculation:**
\`CGPA = Total Grade Points (Grade Point * Course Unit) / Total Units Attempted\`

## Vercel Deployment
1. Push the local repository to GitHub.
2. Log in to Vercel and Import the project.
3. In the "Environment Variables" section on Vercel, paste your Supabase URL, ANON key, and SERVICE ROLE key.
4. Deploy. Next.js App Router utilizes Edge functions and caching for rapid page loading globally.
