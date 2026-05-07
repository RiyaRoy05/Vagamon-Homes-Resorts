export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Total Users</p>
              <h3 className="text-4xl font-extrabold text-gray-900 mt-2">156</h3>
            </div>
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl">
              👥
            </div>
          </div>
          <p className="text-sm text-green-600 mt-4 font-medium">↑ 12% from last month</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Total Properties</p>
              <h3 className="text-4xl font-extrabold text-gray-900 mt-2">42</h3>
            </div>
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center text-2xl">
              🏠
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4 font-medium">Verified listings in Vagamon</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Total Resorts</p>
              <h3 className="text-4xl font-extrabold text-gray-900 mt-2">18</h3>
            </div>
            <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-2xl">
              🏨
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4 font-medium">Premium stay options</p>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-900">System Activity</h2>
          <button className="text-sm text-green-700 font-semibold hover:underline">View All</button>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { msg: "New user registered", time: "5 mins ago", icon: "👤" },
            { msg: "Hill View Villa updated by admin", time: "2 hours ago", icon: "🏠" },
            { msg: "Resort booking confirmed", time: "4 hours ago", icon: "✅" },
            { msg: "New resort added: Green Valley", time: "Yesterday", icon: "🏨" },
          ].map((item, i) => (
            <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="text-sm font-bold text-gray-900">{item.msg}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </div>
              <span className="text-gray-300">→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
