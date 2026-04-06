import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Mock Data for Charts
const balanceData = [
  { month: "Jun", balance: 2000 },
  { month: "Jul", balance: 3500 },
  { month: "Aug", balance: 3000 },
  { month: "Sep", balance: 4800 },
  { month: "Oct", balance: 5200 }, 
];

const spendingData = [
  { name: "Housing", value: 1200 },
  { name: "Food", value: 380 },
  { name: "Utilities", value: 150 },
  { name: "Transport", value: 50 },
];
const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Area Chart - Balance Trend */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Balance Trend
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceData}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f3f4f6"
            />
            <XAxis
              dataKey="month"
              stroke="#9ca3af"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              stroke="#9ca3af"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `$${val}`}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#3b82f6"
              fill="#eff6ff"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart - Spending Breakdown */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Expenses by Category
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spendingData}
              innerRadius={70}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {spendingData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `$${value}`} />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
