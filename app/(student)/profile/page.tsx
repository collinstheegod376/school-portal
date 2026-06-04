import { User, Mail, BookOpen, Calendar, Shield, Camera, Edit2 } from 'lucide-react';

export default function Profile() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Student Profile</h1>
        <button className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-sm">
          <Edit2 size={16} /> Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card p-8 flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-6 border-4 border-white shadow-sm overflow-hidden relative group cursor-pointer">
             <User size={48} />
             <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={24} className="text-white" />
             </div>
          </div>
          <h2 className="text-xl font-bold text-slate-900">John Doe</h2>
          <p className="text-primary font-medium mt-1">ADUN|FS|COM|25|001</p>
          <div className="w-full h-px bg-slate-100 my-6" />
          <p className="text-sm text-slate-500 mb-2">Since 2021</p>
          <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold border border-green-200">Active Student</span>
        </div>

        <div className="lg:col-span-2 glass-card p-8 space-y-8">
          <div>
            <h3 className="text-lg font-bold border-b border-slate-100 pb-4 mb-6">Personal Details</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2 block">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 font-medium" />
              </div>
              <div>
                <label className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2 block">Email Address</label>
                <input type="email" defaultValue="student@adun.edu.ng" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 outline-none text-slate-800 font-medium" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold border-b border-slate-100 pb-4 mb-6">Academic Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-500 mb-1 flex items-center gap-2"><BookOpen size={14} /> Department</p>
                <p className="font-semibold text-slate-800 pl-6">Computer Science</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1 flex items-center gap-2"><Shield size={14} /> Faculty</p>
                <p className="font-semibold text-slate-800 pl-6">Science</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1 flex items-center gap-2"><Calendar size={14} /> Current Level</p>
                <p className="font-semibold text-slate-800 pl-6">100 Level</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1 flex items-center gap-2"><Mail size={14} /> Matric No</p>
                <p className="font-semibold text-slate-800 pl-6">ADUN|FS|COM|25|001</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
