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