export default function Dashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Welcome back, John Doe</h1>
        <div className="flex gap-4 text-sm font-medium">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">ADUN|FS|COM|25|001</span>
          <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-700">100 Level</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 sm:p-8 relative overflow-hidden lg:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 group">
          <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all duration-700" />
          <div className="relative z-10 w-full sm:w-auto">
            <p className="text-slate-500 font-medium mb-1">Current CGPA</p>
            <h2 className="text-5xl font-bold text-slate-900 tracking-tighter">0.00</h2>
            <p className="mt-2 text-sm text-slate-500 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-300" /> Pending Results
            </p>
          </div>
          <div className="w-32 h-32 rounded-full border-8 border-slate-100 flex items-center justify-center">
            <span className="text-2xl font-bold text-slate-400">0%</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <div>
            <p className="text-slate-500 font-medium">Total Units</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">0</h3>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-slate-200 w-[0%]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">Pending Registrations</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 text-center text-slate-500">
              No pending registrations
            </div>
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