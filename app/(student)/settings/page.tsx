export default function Settings() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out max-w-2xl">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Settings</h1>

      <div className="glass-card p-8">
        <h2 className="text-xl font-bold mb-6">Change Password</h2>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Current Password</label>
            <input type="password" placeholder="Enter current password" outline-none="true" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
            <input type="password" placeholder="Minimum 6 characters" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Confirm New Password</label>
            <input type="password" placeholder="Confirm new password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
          </div>

          <button type="button" className="px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
            Update Password
          </button>
        </form>
      </div>
    </div>
  )
}
