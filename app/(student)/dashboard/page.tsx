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