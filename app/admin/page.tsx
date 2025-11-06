export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "Rp 12.345.678",
      change: "+12.5%",
      trend: "up",
      icon: "payments",
      gradient: "from-emerald-500 to-teal-600",
      bgGradient: "from-emerald-50 to-teal-50",
    },
    {
      title: "Total Orders",
      value: "1,234",
      change: "+8.2%",
      trend: "up",
      icon: "shopping_bag",
      gradient: "from-blue-500 to-indigo-600",
      bgGradient: "from-blue-50 to-indigo-50",
    },
    {
      title: "New Customers",
      value: "156",
      change: "+23.1%",
      trend: "up",
      icon: "group_add",
      gradient: "from-purple-500 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
    },
    {
      title: "Pending Orders",
      value: "12",
      change: "-5.3%",
      trend: "down",
      icon: "schedule",
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50",
    },
  ];

  const recentActivities = [
    { 
      type: "order", 
      customer: "Budi Santoso", 
      action: "placed a new order", 
      amount: "Rp 75.000",
      time: "2 minutes ago",
      icon: "shopping_cart",
      color: "bg-blue-500"
    },
    { 
      type: "customer", 
      customer: "Citra Lestari", 
      action: "created an account", 
      time: "15 minutes ago",
      icon: "person_add",
      color: "bg-purple-500"
    },
    { 
      type: "order", 
      customer: "Dewi Anggraini", 
      action: "completed payment", 
      amount: "Rp 120.000",
      time: "1 hour ago",
      icon: "check_circle",
      color: "bg-green-500"
    },
    { 
      type: "review", 
      customer: "Eko Prasetyo", 
      action: "left a 5-star review", 
      time: "2 hours ago",
      icon: "star",
      color: "bg-yellow-500"
    },
    { 
      type: "order", 
      customer: "Ani Yudhoyono", 
      action: "cancelled an order", 
      amount: "Rp 52.000",
      time: "3 hours ago",
      icon: "cancel",
      color: "bg-red-500"
    },
  ];

  const topProducts = [
    { 
      name: "Cappuccino", 
      sold: 156,
      revenue: "Rp 3.900.000",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqESkSzOVWZIvtG8DXxm2gLUOpygoZ4Wb6b4JvFrMmHaguxusi2yn0J-Z9fOV3AtYNgXVoDDtMF7eLchbCO0GibMSSr-5i8rgMua22egaz6a5zIlos__k_HLfUqEkkLdwzJcsuUSO7vsn_iaYk6uQemzPFUEEIeIFW-mbiP9jv5KFC1D-ffaDUwx2bJ3bN1BxhJJOmbVaTrL0sbRpiSykRNttuaYhmXUrY9OgXq9fv6KD7rMmVZrWSMTQPO-5nxrFQBRjEq2v3BRMV",
      trend: "+15%"
    },
    { 
      name: "Latte", 
      sold: 128,
      revenue: "Rp 3.200.000",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3C_ceOnOxRWIMw7CdfcS_Q7SdLn67fOZgCIaz0pesCOvJ3w9LJQ9P7HDGbUz4bmRkYQIn738XW0RTsvIXf9beaIa4nLQjwzd4W9MIZG3P4an7BBGkERIF9TzCwnLn1siZPSgcIePtaC3rrIdSFllmor1hU5BXmOcoXUOXP3-4Z9M0Y-RGMtEhuVqQf6YuepMN0oKKVG5wevBhdV_2sCSfhh5HPgKOdVZI9c_CcfHBSxkF4zjAsXu4UE-dJkUz5R7wIGd0uWj87Fid",
      trend: "+8%"
    },
    { 
      name: "Croissant", 
      sold: 120,
      revenue: "Rp 2.400.000",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=100&h=100&fit=crop",
      trend: "+12%"
    },
    { 
      name: "Espresso", 
      sold: 95,
      revenue: "Rp 1.900.000",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnDeeLRmY2c9rfd2RgDN1amkdYGVeSlG33fK4GWPlULPVBq4vO0CIvxFSuD9lJ-SJinPwG-LWo6JfhrXFNOqBZQjeJFolBZP9tB8O3kmMMsNGqDLWowJbp5qqUQTdIyQOAZFix0W499agRLKa0l1j6tqmIp64zqvDalGO5dsxhfoQGMbZfRkShXz2-2tlweJBij6mLO0YGDyMemDaR42Q4nhUtyyk8C7tVGG4vRbxrCphZsc2sM1LFSMZgtAEwKgWHCpKZeC_eRrHu",
      trend: "+20%"
    },
  ];

  const quickStats = [
    { label: "Avg Order Value", value: "Rp 65.000", icon: "receipt_long" },
    { label: "Customer Satisfaction", value: "4.8/5.0", icon: "sentiment_satisfied" },
    { label: "Today's Revenue", value: "Rp 892.000", icon: "trending_up" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary via-orange-500 to-amber-500 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Admin! ☕</h1>
            <p className="text-white/90 text-lg">Here's what's happening with your café today</p>
          </div>
          <div className="hidden lg:block">
            <div className="flex gap-4">
              {quickStats.map((stat, index) => (
                <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-4 min-w-[160px]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-xl">{stat.icon}</span>
                    <span className="text-xs font-medium opacity-90">{stat.label}</span>
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${stat.bgGradient} rounded-2xl shadow-lg p-6 border border-white/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`bg-gradient-to-br ${stat.gradient} p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-white text-3xl">{stat.icon}</span>
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                <span className="material-symbols-outlined text-sm">
                  {stat.trend === 'up' ? 'trending_up' : 'trending_down'}
                </span>
                {stat.change}
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-600 mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities - Timeline Style */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">notifications_active</span>
              Recent Activities
            </h2>
            <button className="text-sm text-primary hover:text-primary/80 font-semibold flex items-center gap-1">
              View All
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex gap-4 group">
                <div className="relative">
                  <div className={`${activity.color} w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-lg">{activity.icon}</span>
                  </div>
                  {index !== recentActivities.length - 1 && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gray-200"></div>
                  )}
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl p-4 group-hover:bg-gray-100 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {activity.customer} <span className="font-normal text-gray-600">{activity.action}</span>
                      </p>
                      {activity.amount && (
                        <p className="text-primary font-bold mt-1">{activity.amount}</p>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">local_fire_department</span>
            Top Products
          </h2>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="group">
                <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="relative">
                    <div className="absolute -top-2 -left-2 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                      {index + 1}
                    </div>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-16 h-16 rounded-lg object-cover shadow-md group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.sold} sold this month</p>
                    <p className="text-sm font-bold text-primary">{product.revenue}</p>
                  </div>
                  <div className="flex items-center gap-1 text-green-600 font-bold text-sm">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    {product.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 py-3 bg-gradient-to-r from-primary to-orange-500 text-white font-bold rounded-xl hover:shadow-lg transition-shadow flex items-center justify-center gap-2">
            View Full Report
            <span className="material-symbols-outlined">bar_chart</span>
          </button>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">show_chart</span>
            Revenue Overview
          </h2>
          <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
            <div className="text-center">
              <span className="material-symbols-outlined text-6xl text-gray-400 mb-2">insights</span>
              <p className="text-gray-500 font-medium">Chart will be displayed here</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">pie_chart</span>
            Sales by Category
          </h2>
          <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
            <div className="text-center">
              <span className="material-symbols-outlined text-6xl text-gray-400 mb-2">donut_large</span>
              <p className="text-gray-500 font-medium">Chart will be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
