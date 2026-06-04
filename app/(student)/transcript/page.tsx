export default function Transcript() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Academic Transcript</h1>
        <button className="bg-slate-900 text-white px-6 py-2 rounded-xl font-medium shadow-md hover:bg-slate-800 transition-colors">
          Download PDF
        </button>
      </div>

      <div className="glass-card p-10 mt-8 mb-20 relative bg-white mx-auto print:shadow-none print:border-none max-w-4xl">
        <div className="text-center mb-10 border-b border-slate-200 pb-8">
          <h2 className="text-2xl font-bold uppercase tracking-widest text-slate-900">Adun University</h2>
          <p className="text-slate-500 mt-1">Official Student Academic Transcript</p>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-10 text-sm">
          <div>
            <p className="text-slate-500 mb-1">Student Name</p>
            <p className="font-semibold text-slate-900 text-lg">John Doe</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Matriculation Number</p>
            <p className="font-semibold text-slate-900 text-lg">ADUN|FS|COM|25|001</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Faculty</p>
            <p className="font-semibold text-slate-900">Science</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Department</p>
            <p className="font-semibold text-slate-900">Computer Science</p>
          </div>
        </div>

        <div className="text-center py-20 text-slate-400">
          <p>No academic records found for this student.</p>
        </div>
      </div>
    </div>
  )
}
