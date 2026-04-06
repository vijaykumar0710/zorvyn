import React from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { calculateSummary } from "../../../utils/helpers";
import { useStore } from "../../../store/useStore";

export default function SummaryCards() {
  const transactions = useStore((state) => state.transactions);
  const { income, expense, balance } = calculateSummary(transactions);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="p-4 bg-blue-50 text-blue-600 rounded-full">
          <Wallet size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Total Balance</p>
          <h3 className="text-2xl font-bold text-gray-900">
            ${balance.toLocaleString()}
          </h3>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full">
          <TrendingUp size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Total Income</p>
          <h3 className="text-2xl font-bold text-gray-900">
            ${income.toLocaleString()}
          </h3>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="p-4 bg-rose-50 text-rose-600 rounded-full">
          <TrendingDown size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Total Expenses</p>
          <h3 className="text-2xl font-bold text-gray-900">
            ${expense.toLocaleString()}
          </h3>
        </div>
      </div>
    </div>
  );
}
