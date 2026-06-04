# School Portal Architecture & Setup

## Schema Diagram Representation

\`\`\`mermaid
erDiagram
    AL ||--o{ REG : "registers"
    AL ||--o{ RES : "receives"
    AL ||--o{ NOT : "gets"
    AL {
        uuid id PK
        string matric_number UK
        string full_name
        string department
        string faculty
        int level
        int entry_year
    }
    C ||--o{ REG : "offered as"
    C ||--o{ RES : "receives grade for"
    C {
        uuid id PK
        string course_code UK
        string course_title
        int credit_units
        int level
        int semester
        boolean is_compulsory
    }
    REG {
        uuid id PK
        uuid student_id FK
        uuid course_id FK
        int semester
        string session
        string status
    }
    RES {
        uuid id PK
        uuid student_id FK
        uuid course_id FK
        int semester
        string session
        numeric ca_score
        numeric exam_score
        numeric total_score
        string grade
        numeric grade_points
        string remark
    }
    NOT {
        uuid id PK
        uuid student_id FK
        string title
        string message
        string type
        boolean is_read
    }
    ADM {
        uuid id PK
        string full_name
        string email UK
        string role
    }
\`\`\`

## RLS Policies

All data must be accessed securely leveraging Supabase RLS.

- \`students\`:
  - \`SELECT\`: Allow if \`uid()\` equals \`auth.uid()\` (Using custom auth table tracking).
- \`results\`:
  - \`SELECT\`: Allow if \`student_id = auth.uid()\`.
- \`courses\`:
  - \`SELECT\`: Allow for all authenticated users.
- \`registrations\`:
  - \`SELECT\`: Allow if \`student_id = auth.uid()\`.
- \`notifications\`:
  - \`SELECT\`: Allow if \`student_id = auth.uid()\`.

**Admins:** Have service-role equivalents. They bypass RLS primarily or have an override flag in policies.

## API Setup (Server Actions)

To ensure better performance and security, backend mutations map to Server Actions in Next.js 14 App Router.

\`\`\`typescript
"use server"

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitCourseRegistration(studentId: string, courseIds: string[]) {
   const supabase = createClient();
   // implementation here (e.g. loops insert over Supabase table)
   
   revalidatePath('/dashboard')
   revalidatePath('/courses')
}
\`\`\`
