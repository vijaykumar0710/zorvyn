export const calculateSummary = (transactions) => {
  const summary = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === "income") acc.income += transaction.amount;
      else acc.expense += transaction.amount;
      return acc;
    },
    { income: 0, expense: 0 },
  );
  summary.balance = summary.income - summary.expense;
  return summary;
};

export const getInsights = (transactions) => {
  const expenses = transactions.filter((t) => t.type === "expense");
  if (expenses.length === 0) return null;

  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  let topCategory = "";
  let maxAmount = 0;
  for (const [category, amount] of Object.entries(categoryTotals)) {
    if (amount > maxAmount) {
      maxAmount = amount;
      topCategory = category;
    }
  }

  const largestExpense = [...expenses].sort((a, b) => b.amount - a.amount)[0];
  return { topCategory, maxAmount, largestExpense };
};
