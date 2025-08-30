import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Package, AlertTriangle, Calendar, Loader } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

const monthlyData = [
  { month: 'Jan', stockIn: 1200, stockOut: 800, value: 45000 },
  { month: 'Feb', stockIn: 1100, stockOut: 900, value: 52000 },
  { month: 'Mar', stockIn: 1300, stockOut: 850, value: 48000 },
  { month: 'Apr', stockIn: 1150, stockOut: 950, value: 61000 },
  { month: 'May', stockIn: 1400, stockOut: 1100, value: 55000 },
  { month: 'Jun', stockIn: 1250, stockOut: 1000, value: 58000 },
];

export function StockAnalysis() {
  const { products, loading } = useProducts();
  const [selectedPeriod, setSelectedPeriod] = useState('6months');

  // Calculate real analytics from products data
  const totalStock = products.reduce((sum, item) => sum + item.stock, 0);
  const totalValue = products.reduce((sum, item) => sum + (item.price * item.stock), 0);
  const lowStockItems = products.filter(p => p.stock <= p.reorder_level);
  const avgStockIn = monthlyData.reduce((sum, item) => sum + item.stockIn, 0) / monthlyData.length;

  // Generate category stock data from real products
  const categoryStock = products.reduce((acc, product) => {
    const existing = acc.find(item => item.name === product.category);
    if (existing) {
      existing.stock += product.stock;
      existing.value += product.price * product.stock;
    } else {
      acc.push({
        name: product.category,
        stock: product.stock,
        value: product.price * product.stock,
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

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="flex items-center space-x-3">
          <Loader className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600 dark:text-gray-400">Loading analysis...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Stock Analysis</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Analyze inventory trends and optimize stock levels</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Stock Items</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{totalStock.toLocaleString()}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5.2% this month
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Value</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">${totalValue.toLocaleString()}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +8.1% this month
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg Stock In</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{Math.round(avgStockIn)}</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12.3% this month
              </p>
            </div>
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg">
              <Calendar className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Low Stock Items</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{lowStockItems.length}</p>
              <p className="text-sm text-red-600 flex items-center mt-1">
                <AlertTriangle className="w-4 h-4 mr-1" />
                {lowStockItems.length > 0 ? 'Requires attention' : 'All good!'}
              </p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock Movement Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Stock Movement</h3>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            >
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" />
              <YAxis />
              <Area type="monotone" dataKey="stockIn" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
              <Area type="monotone" dataKey="stockOut" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Category Distribution</h3>
          {categoryStock.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryStock}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="stock"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryStock.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-72 text-gray-500 dark:text-gray-400">
              <p>No product data available for analysis</p>
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Alert Table */}
      {lowStockItems.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-3 mb-6">
            <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Low Stock Alert Details</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Product</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Category</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Current Stock</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Reorder Level</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Action</th>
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
                    <td className="py-3 px-4">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md transition-colors duration-200">
                        Reorder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}