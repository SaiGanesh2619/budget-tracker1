import React, { createContext, useContext, useState, useEffect } from 'react';
import { Budget, Category, Transaction } from '../types';

interface BudgetContextType {
  budget: Budget | null;
  transactions: Transaction[];
  setBudget: (budget: Budget) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  updateCategoryBudget: (categoryId: string, amount: number) => void;
  getTotalSpent: () => number;
  getRemainingBudget: () => number;
  getCategorySpending: (categoryId: string) => number;
  initializeDefaultBudget: () => void;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};

export const BudgetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [budget, setBudgetState] = useState<Budget | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const storedBudget = localStorage.getItem('budget');
    const storedTransactions = localStorage.getItem('transactions');

    if (storedBudget) {
      setBudgetState(JSON.parse(storedBudget));
    } else {
      // Initialize with default budget if none exists
      initializeDefaultBudget();
    }

    if (storedTransactions) {
      const parsedTransactions = JSON.parse(storedTransactions).map((t: any) => ({
        ...t,
        date: new Date(t.date),
        expenseType: t.expenseType || 'cash'
      }));
      setTransactions(parsedTransactions);
    }
  }, []);

  useEffect(() => {
    // Save to localStorage whenever budget changes
    if (budget) {
      localStorage.setItem('budget', JSON.stringify(budget));
    }
  }, [budget]);

  useEffect(() => {
    // Save transactions to localStorage
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    // Update category spending when transactions change
    if (budget) {
      const updatedCategories = budget.categories.map(category => {
        const categorySpent = transactions
          .filter(t => t.category === category.name && t.status === 'success')
          .reduce((sum, t) => sum + t.amount, 0);
        
        return { ...category, spent: categorySpent };
      });

      const totalSpent = updatedCategories.reduce((sum, cat) => sum + cat.spent, 0);
      
      setBudgetState(prev => prev ? {
        ...prev,
        categories: updatedCategories,
        totalSpent,
        remaining: prev.totalBudget - totalSpent
      } : null);
    }
  }, [transactions]);

  const initializeDefaultBudget = () => {
    const defaultBudget: Budget = {
      id: '1',
      totalBudget: 50000,
      categories: [
        { 
          id: '1', 
          name: 'Food & Dining', 
          allocated: 15000, 
          spent: 0, 
          color: '#EF4444', 
          icon: 'UtensilsCrossed' 
        },
        { 
          id: '2', 
          name: 'Transportation', 
          allocated: 8000, 
          spent: 0, 
          color: '#10B981', 
          icon: 'Car' 
        },
        { 
          id: '3', 
          name: 'Utilities & Bills', 
          allocated: 12000, 
          spent: 0, 
          color: '#3B82F6', 
          icon: 'Zap' 
        },
        { 
          id: '4', 
          name: 'Shopping', 
          allocated: 10000, 
          spent: 0, 
          color: '#F59E0B', 
          icon: 'ShoppingBag' 
        },
        { 
          id: '5', 
          name: 'Entertainment', 
          allocated: 5000, 
          spent: 0, 
          color: '#8B5CF6', 
          icon: 'Gamepad2' 
        }
      ],
      totalSpent: 0,
      remaining: 50000
    };
    
    setBudgetState(defaultBudget);
  };

  const setBudget = (newBudget: Budget) => {
    setBudgetState(newBudget);
  };

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now().toString(),
      date: new Date(),
      expenseType: transactionData.expenseType || 'cash'
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateCategoryBudget = (categoryId: string, amount: number) => {
    if (!budget) return;
    
    const updatedCategories = budget.categories.map(cat =>
      cat.id === categoryId ? { ...cat, allocated: amount } : cat
    );
    
    const newTotalBudget = updatedCategories.reduce((sum, cat) => sum + cat.allocated, 0);
    
    setBudgetState({
      ...budget,
      categories: updatedCategories,
      totalBudget: newTotalBudget,
      remaining: newTotalBudget - budget.totalSpent
    });
  };

  const getTotalSpent = () => {
    return transactions
      .filter(t => t.status === 'success')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getRemainingBudget = () => {
    return budget ? budget.totalBudget - getTotalSpent() : 0;
  };

  const getCategorySpending = (categoryId: string) => {
    const category = budget?.categories.find(c => c.id === categoryId);
    if (!category) return 0;
    
    return transactions
      .filter(t => t.category === category.name && t.status === 'success')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <BudgetContext.Provider value={{
      budget,
      transactions,
      setBudget,
      addTransaction,
      updateCategoryBudget,
      getTotalSpent,
      getRemainingBudget,
      getCategorySpending,
      initializeDefaultBudget
    }}>
      {children}
    </BudgetContext.Provider>
  );
};