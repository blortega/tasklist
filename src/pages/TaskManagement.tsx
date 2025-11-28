export default function TaskManagement() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Task Management</h1>
            <p className="text-slate-600">Organize and track all your tasks</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-200">
            + New Task
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">To Do</h3>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">4</span>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
                <h4 className="font-medium text-slate-900 mb-1">Design new landing page</h4>
                <p className="text-sm text-slate-600 mb-3">Create mockups for the new homepage</p>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Design</span>
                  <span className="text-xs text-slate-500">Due in 3 days</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">In Progress</h3>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">3</span>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-purple-50 rounded-xl border border-purple-200 hover:border-purple-300 transition-colors cursor-pointer">
                <h4 className="font-medium text-slate-900 mb-1">Implement authentication</h4>
                <p className="text-sm text-slate-600 mb-3">Add OAuth login functionality</p>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Development</span>
                  <span className="text-xs text-slate-500">Due tomorrow</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">Completed</h3>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">8</span>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 hover:border-emerald-300 transition-colors cursor-pointer opacity-75">
                <h4 className="font-medium text-slate-900 mb-1 line-through">Update documentation</h4>
                <p className="text-sm text-slate-600 mb-3">Revise API documentation</p>
                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-medium">Documentation</span>
                  <span className="text-xs text-slate-500">Completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}