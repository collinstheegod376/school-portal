import Link from 'next/link';
import { Home, BookOpen, Layers, User, Settings, Bell, FileText } from 'lucide-react';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex bg-[#F1F5F9] min-h-screen font-sans selection:bg-primary/20 selection:text-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col fixed h-full p-6 z-50">
        <div className="glass-card bg-[#0B1426] border-white/5 h-full rounded-[32px] shadow-2xl shadow-primary/10 text-white p-6 flex flex-col relative overflow-hidden">
          
          <div className="text-2xl font-bold mb-10 flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-400 p-[1px] shadow-lg shadow-primary/20">
              <div className="w-full h-full bg-[#0B1426] rounded-xl flex items-center justify-center">
                <BookOpen size={20} className="text-blue-400" />
              </div>
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">ADUN</span>
          </div>
          
          <nav className="flex-1 space-y-2 relative z-10">
            {[
              { path: '/dashboard', icon: Home, label: 'Dashboard' },
              { path: '/courses', icon: Layers, label: 'Course Registration' },
              { path: '/results', icon: FileText, label: 'Results' },
              { path: '/transcript', icon: BookOpen, label: 'Transcript' },
              { path: '/profile', icon: User, label: 'Profile' },
            ].map(item => (
              <Link key={item.path} href={item.path} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 transition-all duration-300 text-slate-400 hover:text-white group relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <item.icon size={20} className="group-hover:scale-110 group-hover:text-blue-400 transition-all duration-300 relative z-10" />
                <span className="font-medium tracking-wide text-sm relative z-10">{item.label}</span>
              </Link>
            ))}
          </nav>

          <nav className="space-y-2 mt-auto border-t border-white/10 pt-6 relative z-10">
             <Link href="/notifications" className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 transition-all text-slate-400 hover:text-white group">
              <Bell size={20} className="text-slate-500 group-hover:text-blue-400 transition-all" />
              <span className="font-medium text-sm">Notifications</span>
              <span className="ml-auto w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </Link>
            <Link href="/settings" className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 transition-all text-slate-400 hover:text-white group">
              <Settings size={20} className="text-slate-500 group-hover:text-blue-400 transition-all" />
              <span className="font-medium text-sm">Settings</span>
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-72 p-4 sm:p-8 lg:p-10 pb-28 lg:pb-10 w-full overflow-x-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex justify-between items-center mb-6 glass-card px-6 py-4 rounded-3xl sticky top-4 z-40">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-400 p-[1px]">
              <div className="w-full h-full bg-white rounded-lg flex items-center justify-center">
                <BookOpen size={16} className="text-primary" />
              </div>
            </div>
            <h2 className="text-lg font-bold text-slate-800">ADUN</h2>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary font-bold shadow-inner">
            JD
          </div>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:flex justify-between items-center mb-10 glass-card px-8 py-5 rounded-full border border-blue-50 shadow-sm shadow-blue-100/50">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 tracking-tight">Student Portal</h2>
          <div className="flex items-center gap-5">
            <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-blue-500 animate-ping opacity-75" />
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-blue-500" />
            </button>
            <div className="flex items-center gap-3 pl-5 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800 tracking-tight">John Doe</p>
                <p className="text-xs text-slate-500 font-medium">100 Level</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-primary font-bold shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                JD
              </div>
            </div>
          </div>
        </header>
        
        <div className="max-w-[1600px] w-full mx-auto relative">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-4 left-4 right-4 z-50 glass-card bg-white border border-slate-100 shadow-xl rounded-2xl p-2 flex justify-between items-center px-4">
        {[
          { path: '/dashboard', icon: Home, label: 'Home' },
          { path: '/courses', icon: Layers, label: 'Registration' },
          { path: '/results', icon: FileText, label: 'Results' },
          { path: '/profile', icon: User, label: 'Profile' },
        ].map(item => (
          <Link key={item.path} href={item.path} className="flex flex-col items-center gap-1 p-3 rounded-2xl hover:bg-blue-50 text-slate-500 hover:text-primary transition-colors flex-1">
            <item.icon size={22} className="" />
            <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}