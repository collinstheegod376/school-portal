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