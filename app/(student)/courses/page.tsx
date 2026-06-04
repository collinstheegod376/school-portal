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
          <span className="text-xl font-bold text-primary">0</span>
          <span className="text-xs text-slate-400">/ 24 Max</span>
        </div>
      </div>

      <div className="glass-card p-10 mt-8 text-center flex flex-col items-center justify-center text-slate-500">
        <p>No courses available for registration currently.</p>
      </div>
      
      <div className="mt-8 flex justify-end">
        <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5">
          Submit Registration
        </button>
      </div>
    </div>
  )
}