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
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${c.color}`}>{c.remark}</span>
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