import React, { createContext, useContext, useState, useEffect } from 'react';
import { generateMockTransactions } from '../utils/mockData';

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    const savedState = localStorage.getItem('financeAppState');
    if (savedState) {
      return JSON.parse(savedState);
    }
    return {
      transactions: generateMockTransactions(),
      role: 'admin',
      darkMode: false,
    };
  });

  useEffect(() => {
    localStorage.setItem('financeAppState', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  const addTransaction = (transaction) => {
    setState((prev) => ({
      ...prev,
      transactions: [transaction, ...prev.transactions],
    }));
  };

  const updateTransaction = (id, updatedTransaction) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.map((t) => (t.id === id ? updatedTransaction : t)),
    }));
  };

  const deleteTransaction = (id) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }));
  };

  const setRole = (role) => {
    setState((prev) => ({ ...prev, role }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  return (
    <AppContext.Provider
      value={{
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setRole,
        toggleDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
