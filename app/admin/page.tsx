export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "Rp 12.345.678",
      icon: "account_balance_wallet",
      color: "primary",
    },
    {
      title: "Total Orders",
      value: "1.234",
      icon: "shopping_cart",
      color: "primary",
    },
    {
      title: "New Customers",
      value: "56",
      icon: "person_add",
      color: "primary",
    },
    {
      title: "Pending Orders",
      value: "12",
      icon: "pending_actions",
      color: "primary",
    },
  ];

  const recentOrders = [
    { id: "#12345", customer: "Budi Santoso", total: "Rp 75.000", status: "Completed" },
    { id: "#12344", customer: "Citra Lestari", total: "Rp 50.000", status: "Pending" },
    { id: "#12343", customer: "Dewi Anggraini", total: "Rp 120.000", status: "Completed" },
    { id: "#12342", customer: "Eko Prasetyo", total: "Rp 45.000", status: "Cancelled" },
  ];

  const topItems = [
    { name: "Cappuccino", sold: "150 sold", revenue: "Rp 3.750.000" },
    { name: "Croissant", sold: "120 sold", revenue: "Rp 2.400.000" },
    { name: "Latte", sold: "110 sold", revenue: "Rp 2.750.000" },
    { name: "Americano", sold: "95 sold", revenue: "Rp 2.090.000" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 border border-primary/10 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-primary/70 text-sm font-medium mb-2">{stat.title}</p>
                <p className="text-2xl font-bold text-text-light">{stat.value}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <span className="material-symbols-outlined text-primary text-3xl">{stat.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 border border-primary/10">
          <h2 className="text-xl font-bold text-primary mb-6">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-primary/20">
                  <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Total</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-light text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-primary/5 hover:bg-primary/5 transition">
                    <td className="py-4 px-4 font-medium text-text-light">{order.id}</td>
                    <td className="py-4 px-4 text-text-light/80">{order.customer}</td>
                    <td className="py-4 px-4 text-text-light/80">{order.total}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-primary/10">
          <h2 className="text-xl font-bold text-primary mb-6">Top Selling Items</h2>
          <div className="space-y-4">
            {topItems.map((item, index) => (
              <div key={index} className="flex justify-between items-center pb-4 border-b border-primary/10 last:border-0">
                <div>
                  <p className="font-semibold text-text-light">{item.name}</p>
                  <p className="text-xs text-primary/70">{item.sold}</p>
                </div>
                <p className="font-bold text-text-light">{item.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
