import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import TransactionHistory from '../components/History/TransactionHistory';
import ExpenseForm from '../components/Expenses/ExpenseForm';

const Expenses: React.FC = () => {
  const [showExpenseForm, setShowExpenseForm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-600">Track and manage your expense history</p>
        </div>
        
        <button 
          onClick={() => setShowExpenseForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Expense</span>
        </button>
      </div>

      {/* Transaction History Component */}
      <TransactionHistory />

      {/* Expense Form Modal */}
      {showExpenseForm && (
        <ExpenseForm onClose={() => setShowExpenseForm(false)} />
      )}
    </div>
  );
};

export default Expenses;