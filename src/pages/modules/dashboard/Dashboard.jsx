import React from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { FiArrowUpRight } from "react-icons/fi";

const colorMap = {
  red: {
    text: 'text-red-500',
    bg: 'bg-red-100',
    border: 'border-red-500',
    pillText: 'text-red-600',
    radius : 'rounded-full',
  },
  green: {
    text: 'text-green-500',
    bg: 'bg-green-100',
    border: 'border-green-500',
    pillText: 'text-green-600',
  },
  blue: {
    text: 'text-blue-500',
    bg: 'bg-blue-100',
    border: 'border-blue-500',
    pillText: 'text-blue-600',
  },
  yellow: {
    text: 'text-yellow-500',
    bg: 'bg-yellow-100',
    border: 'border-yellow-500',
    pillText: 'text-yellow-600',
  },
  // Add more if needed
};

const data = [
  { label: "Total Customer", total: "4,42,236", change: "59.3%", month: "35,000", color: "blue" },
  { label: "Total Delivery Boy", total: "78,250", change: "70.5%", month: "8,900", color: "green" },
  { label: "Total Order", total: "8,50,078", change: "27.4%", month: "2,40,395", color: "red" },
  { label: "Total Branch", total: "18,800", change: "27.4%", month: "1,943", color: "yellow" },
];

const barData = [
  { month: "Jan", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Feb", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Mar", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Apr", customers: 1005, delivery: 200, orders: 5000 },
  { month: "May", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Jun", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Jul", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Aug", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Sep", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Oct", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Nov", customers: 1005, delivery: 200, orders: 5000 },
  { month: "Dec", customers: 1005, delivery: 200, orders: 5000 },
];

const deliveryReportData = [
  { name: 'Mon', value: 1200 },
  { name: 'Tue', value: 2100 },
  { name: 'Wed', value: 800 },
  { name: 'Thu', value: 1600 },
  { name: 'Fri', value: 900 },
  { name: 'Sat', value: 1700 },
  { name: 'Sun', value: 1300 },
];

const incomeData = [
  { name: 'Mon', income: 1750 },
  { name: 'Tue', income: 2600 },
  { name: 'Wed', income: 1300 },
  { name: 'Thu', income: 1800 },
  { name: 'Fri', income: 1950 },
  { name: 'Sat', income: 1500 },
  { name: 'Sun', income: 1200 },
];

export default function Dashboard() {
  return (
    <div className="p-4 space-y-6">
      {/* Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
  {data.map(({ label, total, change, month, color }, i) => {
    const styles = colorMap[color] || {};
    return (
      <div key={i} className="bg-white rounded-xl shadow p-5 border border-gray-100">
        <div className="text-gray-600 text-lg mb-2">{label}</div>
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold">{total}</div>
          <div className={`flex items-center gap-1 text-sm px-2 py-1 rounded-lg border ${styles.border} ${styles.bg} ${styles.pillText}`}>
            <FiArrowUpRight className="w-4 h-4" />
            {change}
          </div>
        </div>
        <div className={`mt-2 text-sm ${styles.text}`}>{month} this month</div>
      </div>
    );
  })}
</div>


      {/* Branch Overview */}
      <div className="bg-white rounded-xl p-4 shadow">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <h3 className="text-lg font-semibold">Branch Overview</h3>
          <div className="flex gap-2 mt-2 md:mt-0">
            <select className="border rounded px-2 py-1 text-sm">
              <option>2025</option>
            </select>
            <select className="border rounded px-2 py-1 text-sm">
              <option>Supply Wing</option>
            </select>
          </div>
        </div>
        <div className="flex items-center justify-content mb-4">
        <div className="flex items-center space-x-3">
      <div className="w-6 h-6  bg-blue-500 rounded-sm"></div>
      <span className="text-lg font-medium text-gray-900">Total Customer</span>
    </div>
    <div className="flex items-center space-x-3">
      <div className="w-6 h-6 ml-5 bg-green-500 rounded-sm"></div>
      <span className="text-lg font-medium text-gray-900">Total Delivery Boy</span>
    </div>
    <div className="flex items-center space-x-3">
      <div className="w-6 h-6 ml-5  bg-red-500 rounded-sm"></div>
      <span className="text-lg font-medium text-gray-900">Total Order</span>
    </div>
    </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="month" />
            <Tooltip />
            <Bar dataKey="customers" fill="#3B82F6" name="Total Customer" />
            <Bar dataKey="delivery" fill="#10B981" name="Total Delivery Boy" />
            <Bar dataKey="orders" fill="#EF4444" name="Total Order" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Delivery Report */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
            <h3 className="text-lg font-semibold">Delivery Report</h3>
            <div className="flex gap-2 mt-2 md:mt-0">
              <select className="border rounded px-2 py-1 text-sm">
                <option>2025</option>
              </select>
              <select className="border rounded px-2 py-1 text-sm">
                <option>Supply Wing</option>
              </select>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={deliveryReportData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#3B82F6" fill="#DBEAFE" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Income Overview */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex justify-between items-start md:items-center mb-4">
            <div>
              <h3 className="text-lg font-semibold">Income Overview</h3>
              <p className="text-sm text-gray-500">This Week Statistics</p>
              <p className="text-xl font-bold mt-1">₹9,370</p>
            </div>
            <select className="border rounded px-2 py-1 text-sm">
              <option>Supply Wing</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={incomeData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="income" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
