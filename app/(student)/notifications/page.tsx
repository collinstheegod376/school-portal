import { BellDot } from 'lucide-react';

export default function Notifications() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Notifications</h1>

      <div className="glass-card overflow-hidden">
        <div className="p-10 text-center flex flex-col items-center justify-center text-slate-500 bg-slate-50/50">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
             <BellDot size={24} />
          </div>
          <p className="text-lg font-medium text-slate-700">No new notifications</p>
          <p className="text-sm mt-1">You&apos;re completely caught up.</p>
        </div>
      </div>
    </div>
  )
}
