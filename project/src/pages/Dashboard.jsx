import React from 'react';
import { Package, TrendingUp, Users, AlertTriangle, IndianRupee, ShoppingCart, Loader } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useProducts } from '../hooks/useProducts';
import { useSellers } from '../hooks/useSellers';

const statsData = [
  { name: 'Jan', sales: 4000, stock: 2400 },
  { name: 'Feb', sales: 3000, stock: 1398 },
  { name: 'Mar', sales: 2000, stock: 9800 },
  { name: 'Apr', sales: 2780, stock: 3908 },
  { name: 'May', sales: 1890, stock: 4800 },
  { name: 'Jun', sales: 2390, stock: 3800 },
];

export function Dashboard() {
  const { products, loading: productsLoading } = useProducts();
  const { sellers, loading: sellersLoading } = useSellers();

  const loading = productsLoading || sellersLoading;

  // Calculate real stats from data
  const totalProducts = products.length;
  const activeSellers = sellers.filter(s => s.status === 'active').length;
  const lowStockItems = products.filter(p => p.stock <= p.reorder_level);
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

  // Generate category data from real products
  const categoryData = products.reduce((acc, product) => {
    const existing = acc.find(item => item.name === product.category);
    if (existing) {
      existing.value += product.stock;
    } else {
      acc.push({
        name: product.category,
        value: product.stock,
        color: getCategoryColor(product.category)
      });
    }
    return acc;
  }, []);

  function getCategoryColor(category) {
    const colors = {
      'Electronics': '#3B82F6',
      'Clothing': '#10B981',
      'Books': '#F59E0B',
      'Sports': '#EF4444',
      'Home & Garden': '#8B5CF6'
    };
    return colors[category] || '#6B7280';
  }

  const recentActivities = [
    { id: 1, action: 'Product Added', item: 'New inventory item', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'Low Stock Alert', item: 'Stock level warning', time: '4 hours ago', type: 'warning' },
    { id: 3, action: 'Seller Added', item: 'New vendor registered', time: '1 day ago', type: 'info' },
    { id: 4, action: 'Stock Updated', item: 'Inventory refreshed', time: '2 days ago', type: 'success' },
  ];

  const stats = [
    { title: 'Total Products', value: totalProducts.toString(), icon: Package, color: 'blue', change: '+12%' },
    { title: 'Total Value', value: `₹${totalValue.toLocaleString()}`, icon: IndianRupee, color: 'green', change: '+8%' },
    { title: 'Active Sellers', value: activeSellers.toString(), icon: Users, color: 'purple', change: '+5%' },
    { title: 'Low Stock Items', value: lowStockItems.length.toString(), icon: AlertTriangle, color: 'red', change: '-3%' },
  ];

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="flex items-center space-x-3">
          <Loader className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600 dark:text-gray-400">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome back! Here's what's happening with your inventory.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mt-2">{stat.value}</p>
                <p className={`text-sm mt-2 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`p-3 rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-900/20`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock Movement Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Stock Movement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statsData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="name" className="text-gray-600 dark:text-gray-400" />
              <YAxis className="text-gray-600 dark:text-gray-400" />
              <Bar dataKey="sales" fill="#3B82F6" radius={4} />
              <Bar dataKey="stock" fill="#10B981" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Category Distribution</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-72 text-gray-500 dark:text-gray-400">
              <p>No product data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Low Stock Alert</h3>
        </div>
        
        {lowStockItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Product</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Category</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Current Stock</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Reorder Level</th>
                </tr>
              </thead>
              <tbody>
                {lowStockItems.map((item, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                    <td className="py-3 px-4 font-medium text-gray-800 dark:text-white">{item.name}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{item.category}</td>
                    <td className="py-3 px-4">
                      <span className="text-red-600 dark:text-red-400 font-medium">{item.stock}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{item.reorder_level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>All products are well stocked!</p>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Activity</h3>
          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
            View All
          </button>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
              <div className={`p-2 rounded-lg ${
                activity.type === 'success' ? 'bg-green-100 dark:bg-green-900/20' :
                activity.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                'bg-blue-100 dark:bg-blue-900/20'
              }`}>
                {activity.type === 'success' ? (
                  <Package className={`w-4 h-4 text-green-600 dark:text-green-400`} />
                ) : activity.type === 'warning' ? (
                  <AlertTriangle className={`w-4 h-4 text-yellow-600 dark:text-yellow-400`} />
                ) : (
                  <Users className={`w-4 h-4 text-blue-600 dark:text-blue-400`} />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800 dark:text-white">{activity.action}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{activity.item}</p>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}