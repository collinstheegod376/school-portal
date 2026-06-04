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
            <tr>
              <td colSpan={6} className="px-6 py-8 text-center text-slate-500 bg-slate-50/50">
                No results recorded yet.
              </td>
            </tr>
          </tbody>
        </table>
        <div className="px-6 py-4 bg-slate-50/50 flex justify-end gap-6 text-sm">
          <p><span className="text-slate-500">Semester GPA:</span> <span className="font-bold text-lg">0.00</span></p>
        </div>
      </div>
    </div>
  )
}