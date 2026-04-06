import React from "react";
import { Lightbulb } from "lucide-react";
import { getInsights } from "../../../utils/helpers";
import { useStore } from "../../../store/useStore";


export default function Insights() {
  const transactions = useStore((state) => state.transactions); 
  const insights = getInsights(transactions);

  if (!insights) return null;

  return (
    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-6 mb-8">
      <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
        <Lightbulb className="text-blue-500" size={20} /> Smart Insights
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-50 flex items-start gap-3">
          <div className="mt-0.5 w-2 h-2 rounded-full bg-rose-500 flex-shrink-0"></div>
          <div>
            <p className="text-sm font-medium text-gray-800">
              Highest Spending
            </p>
            <p className="text-sm text-gray-600 mt-1">
              You spent the most on{" "}
              <strong className="text-gray-900">{insights.topCategory}</strong>{" "}
              (${insights.maxAmount.toLocaleString()}).
            </p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-50 flex items-start gap-3">
          <div className="mt-0.5 w-2 h-2 rounded-full bg-amber-500 flex-shrink-0"></div>
          <div>
            <p className="text-sm font-medium text-gray-800">
              Notable Transaction
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Largest expense:{" "}
              <strong className="text-gray-900">
                {insights.largestExpense.description}
              </strong>{" "}
              (${insights.largestExpense.amount.toLocaleString()}).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
