import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/Expenses/ExpenseForm';

const AddExpense: React.FC = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(true);

  const handleClose = () => {
    setShowForm(false);
    navigate('/expenses');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/expenses')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Expense</h1>
          <p className="text-gray-600">Record a new expense transaction</p>
        </div>
      </div>

      {/* Expense Form */}
      {showForm && <ExpenseForm onClose={handleClose} />}
    </div>
  );
};

export default AddExpense;