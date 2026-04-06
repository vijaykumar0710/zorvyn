import React, { useState } from "react";
import TransactionTable from "./components/transactions/TransactionTable";
import SummaryCards from "./components/transactions/dashboard/SummaryCards";
import Charts from "./components/transactions/dashboard/Charts";
import Insights from "./components/transactions/dashboard/Insights";
import { Plus, X } from "lucide-react";
import { useStore } from "./store/useStore"; 

function App() {
  const { role, setRole, addTransaction, editTransaction } = useStore();
  const [showModal, setShowModal] = useState(false);
  const emptyForm = {
    id: null,
    description: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  };
  const [formData, setFormData] = useState(emptyForm);

  const handleEditClick = (transaction) => {
    const formattedDate = new Date(transaction.date)
      .toISOString()
      .split("T")[0];
    setFormData({ ...transaction, date: formattedDate });
    setShowModal(true);
  };

  const handleAddClick = () => {
    setFormData(emptyForm);
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (formData.id) {
      editTransaction({ ...formData, amount: Number(formData.amount) });
    } else {
      addTransaction({
        ...formData,
        id: Math.random().toString(),
        amount: Number(formData.amount),
      });
    }
    setShowModal(false);
    setFormData(emptyForm);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Financial Overview
            </h1>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-200">
            <span className="text-sm font-semibold text-gray-600 uppercase">
              Role:
            </span>
            {/* Update role via Zustand */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="bg-white border text-sm rounded-md py-1.5 px-3"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </header>
        <SummaryCards />
        <Insights />
        <Charts />

        <div className="mt-8 flex justify-between items-end mb-4 px-1">
          <h2 className="text-xl font-bold text-gray-800">Transactions</h2>
          {role === "admin" && (
            <button
              onClick={handleAddClick}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>

        <TransactionTable onEdit={handleEditClick} />

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">
                  {formData.id ? "Edit Transaction" : "Add Transaction"}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-800"
                >
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full border rounded-lg p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Description
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full border rounded-lg p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Amount ($)
                  </label>
                  <input
                    required
                    type="number"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    className="w-full border rounded-lg p-2"
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm text-gray-600 mb-1">
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                      }
                      className="w-full border rounded-lg p-2"
                    >
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm text-gray-600 mb-1">
                      Category
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full border rounded-lg p-2"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 mt-2"
                >
                  {formData.id ? "Save Changes" : "Save Transaction"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;