import { useCustomers } from "@/hooks/use-customers";
import { Sidebar } from "@/components/Sidebar";
import { DollarSign, Users, TrendingUp, BarChart3, Loader2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: customers, isLoading } = useCustomers();

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 ml-64 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </main>
      </div>
    );
  }

  const customerList = customers || [];
  
  // Calculate stats
  const totalCustomers = customerList.length;
  
  // Calculate weekly revenue (assuming ratePerVisit * 4 for monthly / 4 for weekly roughly)
  // For simplicity, just sum up rates for customers with "Weekly" frequency
  const weeklyRevenue = customerList.reduce((acc, curr) => {
    if (curr.serviceFrequency === "Weekly") return acc + curr.ratePerVisit;
    if (curr.serviceFrequency === "Bi-Weekly") return acc + (curr.ratePerVisit / 2);
    if (curr.serviceFrequency === "Monthly") return acc + (curr.ratePerVisit / 4);
    return acc;
  }, 0);

  // Services this week (approximate based on frequency)
  const servicesThisWeek = customerList.reduce((acc, curr) => {
    if (curr.serviceFrequency === "Weekly") return acc + 1;
    if (curr.serviceFrequency === "Bi-Weekly") return acc + 0.5;
    return acc + 0.25;
  }, 0);

  // Mock chart data based on calculated revenue
  const chartData = [
    { name: 'Mon', revenue: weeklyRevenue * 0.15 },
    { name: 'Tue', revenue: weeklyRevenue * 0.18 },
    { name: 'Wed', revenue: weeklyRevenue * 0.22 },
    { name: 'Thu', revenue: weeklyRevenue * 0.20 },
    { name: 'Fri', revenue: weeklyRevenue * 0.15 },
    { name: 'Sat', revenue: weeklyRevenue * 0.10 },
    { name: 'Sun', revenue: 0 },
  ];

  return (
    <div className="flex h-screen bg-gray-50/50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <header className="mb-8">
          <h2 className="text-3xl font-display font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-500 mt-1">Welcome back, here's what's happening today.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <DollarSign className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12%
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Weekly Revenue</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              ${Math.round(weeklyRevenue).toLocaleString()}
            </h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-600">
                <Users className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                <TrendingUp className="w-3 h-3 mr-1" />
                +4%
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Active Customers</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{totalCustomers}</h3>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                Stable
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Services This Week</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{Math.round(servicesThisWeek)}</h3>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
              <p className="text-sm text-gray-500">Weekly income distribution</p>
            </div>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6b7280', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6b7280', fontSize: 12 }} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                  }}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="url(#colorGradient)" 
                  radius={[4, 4, 0, 0]} 
                  barSize={40}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
