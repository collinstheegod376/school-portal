const fs = require('fs');
const path = require('path');

const dirs = [
  'app',
  'app/(auth)',
  'app/(auth)/login',
  'app/(student)',
  'app/(student)/dashboard',
  'app/(student)/results',
  'app/(student)/courses',
  'app/(student)/transcript',
  'app/(student)/profile',
  'app/(student)/settings',
  'app/(student)/notifications',
  'app/(admin)',
  'app/(admin)/admin',
  'app/(admin)/admin/login',
  'app/(admin)/admin/dashboard',
  'app/(admin)/admin/students',
  'app/(admin)/admin/results',
  'app/(admin)/admin/courses',
  'app/(admin)/admin/registrations',
  'app/(admin)/admin/notifications',
  'app/(admin)/admin/settings',
  'components',
  'components/ui',
  'components/student',
  'components/admin',
  'lib',
  'lib/supabase',
  'public'
];

dirs.forEach(d => fs.mkdirSync(path.join(__dirname, d), { recursive: true }));

const files = {
  'lib/cgpa.ts': `
export interface Result {
  credit_units: number;
  grade_points: number;
  ca_score?: number;
  exam_score?: number;
  grade?: string;
  session?: string;
  semester?: number;
}

export function calculateCGPA(results: Result[]) {
  let totalPoints = 0;
  let totalUnitsAttempted = 0;
  let totalUnitsPassed = 0;

  results.forEach(r => {
    totalUnitsAttempted += r.credit_units;
    totalPoints += (r.grade_points * r.credit_units);
    if (r.grade_points > 0) totalUnitsPassed += r.credit_units;
  });

  const cgpa = totalUnitsAttempted > 0 ? (totalPoints / totalUnitsAttempted).toFixed(2) : '0.00';
  let degreeClass = 'Pass';
  const c = parseFloat(cgpa);
  if (c >= 4.5) degreeClass = 'First Class';
  else if (c >= 3.5) degreeClass = 'Second Class Upper';
  else if (c >= 2.4) degreeClass = 'Second Class Lower';
  else if (c >= 1.5) degreeClass = 'Third Class';

  return { cgpa, degreeClass, totalUnitsAttempted, totalUnitsPassed };
}
`,
  'lib/supabase/client.ts': `
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
`,
  'lib/supabase/server.ts': `
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export function createClient() {
  const cookieStore = cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options)
            })
          } catch (error) {
            // The setAll method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )
}
`,
  'lib/types.ts': `
export interface Student {
  id: string;
  matric_number: string;
  full_name: string;
  email?: string;
  department: string;
  faculty: string;
  level: number;
  entry_year: number;
  profile_photo_url?: string;
}
`,
  'tailwind.config.ts': `
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        primary: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#60A5FA",
        },
        slate: {
          900: "#0f172a",
          800: "#1e293b",
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(37, 99, 235, 0.1)',
      }
    },
  },
  plugins: [],
};
export default config;
`,
  'app/globals.css': `
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .glass-card {
    @apply bg-white border border-[#2563EB]/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[24px] backdrop-blur-md;
  }
}

body {
  color: #0f172a;
  background: #F8FAFC;
}
`,
  'app/layout.tsx': `
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'University Portal',
  description: 'Premium Fintech-inspired Student Portal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
`,
  'app/page.tsx': `
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/login');
}
`,
  'app/(auth)/login/page.tsx': `
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8FAFC]">
      <div className="glass-card w-full max-w-md p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-light via-primary to-primary-dark" />
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Welcome Back</h1>
        <p className="text-slate-500 mb-8">Sign in to your university portal</p>
        
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Matric Number</label>
            <input 
              type="text" 
              placeholder="ADUN|FS|COM|25|001" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
          </div>
          <Link href="/dashboard" className="w-full block text-center bg-primary hover:bg-primary-dark text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-primary/25">
            Sign In
          </Link>
        </form>
      </div>
    </div>
  )
}
`,
  'app/(student)/layout.tsx': `
import Link from 'next/link';
import { Home, BookOpen, Layers, User, Settings, Bell, FileText } from 'lucide-react';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <aside className="w-64 fixed h-full p-6">
        <div className="glass-card bg-[#0f172a] h-full rounded-[28px] text-white p-6 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary blur-[80px] opacity-20" />
          <div className="text-2xl font-bold mb-10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen size={18} className="text-white" />
            </div>
            ADUN
          </div>
          
          <nav className="flex-1 space-y-2">
            {[
              { path: '/dashboard', icon: Home, label: 'Dashboard' },
              { path: '/courses', icon: Layers, label: 'Course Registration' },
              { path: '/results', icon: FileText, label: 'Results' },
              { path: '/transcript', icon: BookOpen, label: 'Transcript' },
              { path: '/profile', icon: User, label: 'Profile' },
            ].map(item => (
              <Link key={item.path} href={item.path} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-slate-300 hover:text-white group">
                <item.icon size={20} className="group-hover:scale-110 transition-transform text-slate-400 group-hover:text-primary-light" />
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="space-y-2 mt-auto border-t border-white/10 pt-4">
             <Link href="/notifications" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-slate-300 hover:text-white group">
              <Bell size={20} className="text-slate-400 group-hover:text-white" />
              Notifications
            </Link>
            <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-slate-300 hover:text-white group">
              <Settings size={20} className="text-slate-400 group-hover:text-white" />
              Settings
            </Link>
          </nav>
        </div>
      </aside>
      
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-10 glass-card px-8 py-4 rounded-full">
          <h2 className="text-xl font-semibold text-slate-800 tracking-tight">Student Portal</h2>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              JD
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}
`,
  'app/(student)/dashboard/page.tsx': `
export default function Dashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Welcome back, John Doe</h1>
        <div className="flex gap-4 text-sm font-medium">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">ADUN|FS|COM|25|001</span>
          <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-700">300 Level</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 relative overflow-hidden col-span-2 flex items-center justify-between">
          <div className="absolute right-0 top-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div>
            <p className="text-slate-500 font-medium mb-1">Current CGPA</p>
            <h2 className="text-5xl font-bold text-slate-900 tracking-tighter">4.82</h2>
            <p className="mt-2 text-sm text-primary font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> First Class Honors
            </p>
          </div>
          <div className="w-32 h-32 rounded-full border-8 border-primary/10 border-t-primary border-r-primary flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.2)]">
            <span className="text-2xl font-bold">96%</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <div>
            <p className="text-slate-500 font-medium">Total Units</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">112</h3>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-slate-800 w-[80%]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">Pending Registrations</h3>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex justify-between items-center p-4 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                <div>
                  <h4 className="font-semibold text-slate-800">CSC30{i}</h4>
                  <p className="text-sm text-slate-500">3 Units • Core Course</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-600 border border-yellow-200">Pending</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">GPA Trend</h3>
          <div className="h-48 w-full bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 relative overflow-hidden">
             {/* Chart Placeholder */}
             <svg className="w-full h-full text-primary/20" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0,100 C20,80 40,90 60,40 C80,20 100,30 100,30 L100,100 Z" fill="currentColor" />
               <path d="M0,100 C20,80 40,90 60,40 C80,20 100,30 100,30" fill="none" stroke="#2563EB" strokeWidth="2" />
             </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
`,
  'app/(student)/results/page.tsx': `
export default function Results() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Academic Results</h1>
      
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="font-semibold">2023/2024 Session • Semester 1</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-sm text-slate-500">
              <th className="px-6 py-4 font-medium">Course Code</th>
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">Units</th>
              <th className="px-6 py-4 font-medium">Total</th>
              <th className="px-6 py-4 font-medium">Grade</th>
              <th className="px-6 py-4 font-medium">Remark</th>
            </tr>
          </thead>
          <tbody>
            {[
              { code: 'CSC101', title: 'Intro to Computing', units: 3, total: 85, grade: 'A', remark: 'Pass', color: 'text-green-600 bg-green-50 border-green-200' },
              { code: 'MTH101', title: 'General Math I', units: 3, total: 65, grade: 'B', remark: 'Pass', color: 'text-green-600 bg-green-50 border-green-200' },
              { code: 'GST101', title: 'Use of English', units: 2, total: 35, grade: 'F', remark: 'Fail', color: 'text-red-600 bg-red-50 border-red-200' }
            ].map(c => (
              <tr key={c.code} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-semibold text-slate-800">{c.code}</td>
                <td className="px-6 py-4 text-slate-600">{c.title}</td>
                <td className="px-6 py-4 text-slate-600">{c.units}</td>
                <td className="px-6 py-4 font-medium">{c.total}</td>
                <td className="px-6 py-4 font-bold text-slate-900">{c.grade}</td>
                <td className="px-6 py-4">
                  <span className={\`text-xs font-semibold px-3 py-1 rounded-full border \${c.color}\`}>{c.remark}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-6 py-4 bg-slate-50/50 flex justify-end gap-6 text-sm">
          <p><span className="text-slate-500">Semester GPA:</span> <span className="font-bold text-lg">3.40</span></p>
        </div>
      </div>
    </div>
  )
}
`,
  'app/(student)/courses/page.tsx': `
export default function Courses() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Course Registration</h1>
          <p className="text-slate-500">2024/2025 Session • Semester 1</p>
        </div>
        <div className="glass-card px-6 py-3 rounded-full flex items-center gap-4">
          <span className="text-sm font-medium text-slate-500">Selected Units:</span>
          <span className="text-xl font-bold text-primary">15</span>
          <span className="text-xs text-slate-400">/ 24 Max</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 auto-rows-max">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="glass-card p-5 flex items-center justify-between group hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                <span className="font-bold">3U</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-800">CSC30{i}</h3>
                <p className="text-sm text-slate-500">Advanced Programming {i}</p>
              </div>
            </div>
            <input type="checkbox" checked={i < 4} disabled={i < 3} className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" onChange={()=>{}}/>
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-end">
        <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5">
          Submit Registration
        </button>
      </div>
    </div>
  )
}
`
};

for (const [filepath, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(__dirname, filepath), content.trim());
}

console.log("Setup complete!");
