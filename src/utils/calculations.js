export const getTotalBalance = (transactions) => {
  return transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);
};

export const getTotalIncome = (transactions) => {
  return transactions.filter((t) => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
};

export const getTotalExpenses = (transactions) => {
  return transactions.filter((t) => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
};

export const getBalanceTrend = (transactions) => {
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const monthlyData = new Map();
  let runningBalance = 0;

  sortedTransactions.forEach((transaction) => {
    const date = new Date(transaction.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    if (transaction.type === 'income') {
      runningBalance += transaction.amount;
    } else {
      runningBalance -= transaction.amount;
    }

    monthlyData.set(monthKey, runningBalance);
  });

  const months = Array.from(monthlyData.keys()).slice(-6);
  return months.map((month) => ({
    month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    balance: Math.round(monthlyData.get(month) || 0),
  }));
};

export const getSpendingByCategory = (transactions) => {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const categoryTotals = new Map();

  expenses.forEach((expense) => {
    const current = categoryTotals.get(expense.category) || 0;
    categoryTotals.set(expense.category, current + expense.amount);
  });

  return Array.from(categoryTotals.entries())
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);
};

export const getHighestSpendingCategory = (transactions) => {
  const spending = getSpendingByCategory(transactions);
  return spending.length > 0 ? spending[0].name : 'N/A';
};

export const getCurrentMonthData = (transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const currentMonthTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.date);
    return (
      transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear
    );
  });

  const income = getTotalIncome(currentMonthTransactions);
  const expenses = getTotalExpenses(currentMonthTransactions);
  const savings = income - expenses;

  return { income, expenses, savings };
};
