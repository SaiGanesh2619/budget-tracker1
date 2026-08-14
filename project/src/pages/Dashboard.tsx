import React, { useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, DollarSign, Settings, Plus, PiggyBank } from 'lucide-react';
import StatsCard from '../components/Dashboard/StatsCard';
import CategoryCard from '../components/Dashboard/CategoryCard';
import BudgetChart from '../components/Dashboard/BudgetChart';
import SpendingChart from '../components/Dashboard/SpendingChart';
import BudgetSetup from '../components/Budget/BudgetSetup';
import ExpenseForm from '../components/Expenses/ExpenseForm';
import { useBudget } from '../context/BudgetContext';

const Dashboard: React.FC = () => {
  const { budget, getTotalSpent, getRemainingBudget } = useBudget();
  const [showBudgetSetup, setShowBudgetSetup] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);

  if (!budget) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Setting up your budget...</p>
        </div>
      </div>
    );
  }

  const totalSpent = getTotalSpent();
  const remaining = getRemainingBudget();
  const spentPercentage = (totalSpent / budget.totalBudget) * 100;

  return (
    <div className="space-y-8">
      {/* Welcome Message for New Users */}
      {totalSpent === 0 && (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-2">Welcome to Your Budget Tracker!</h2>
              <p className="text-blue-100 mb-4">
                We've set up a starter budget of ₹50,000 with common categories. 
                You can customize these amounts and add your first expense to get started.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowExpenseForm(true)}
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                >
                  Add Your First Expense
                </button>
                <button
                  onClick={() => setShowBudgetSetup(true)}
                  className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-300 transition-colors font-medium"
                >
                  Customize Budget
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <PiggyBank className="w-16 h-16 text-blue-200" />
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Overview of your financial activity</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={() => setShowExpenseForm(true)}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
          
          <button
            onClick={() => setShowBudgetSetup(true)}
            className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Settings className="w-4 h-4" />
            <span>Edit Budget</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Budget"
          value={`₹${budget.totalBudget.toLocaleString()}`}
          subtitle="Monthly allocation"
          icon={Wallet}
          color="bg-blue-500"
        />
        
        <StatsCard
          title="Total Spent"
          value={`₹${totalSpent.toLocaleString()}`}
          subtitle={`${spentPercentage.toFixed(1)}% of budget`}
          icon={TrendingDown}
          color="bg-red-500"
        />
        
        <StatsCard
          title="Remaining"
          value={`₹${remaining.toLocaleString()}`}
          subtitle={`${(100 - spentPercentage).toFixed(1)}% left`}
          icon={TrendingUp}
          color="bg-green-500"
        />
        
        <StatsCard
          title="Categories"
          value={budget.categories.length.toString()}
          subtitle="Active budget categories"
          icon={DollarSign}
          color="bg-purple-500"
        />
      </div>

      {/* Budget Alert */}
      {spentPercentage > 90 && (
        <div className={`rounded-lg p-4 ${
          spentPercentage > 100 ? 'bg-red-100 border border-red-200' : 'bg-yellow-100 border border-yellow-200'
        }`}>
          <div className="flex items-center space-x-2">
            <span className={`text-lg ${spentPercentage > 100 ? 'text-red-600' : 'text-yellow-600'}`}>
              ⚠️
            </span>
            <p className={`font-medium ${spentPercentage > 100 ? 'text-red-800' : 'text-yellow-800'}`}>
              {spentPercentage > 100 
                ? `You've exceeded your budget by ₹${(totalSpent - budget.totalBudget).toLocaleString()}!`
                : `You've used ${spentPercentage.toFixed(1)}% of your budget. Consider monitoring your spending.`
              }
            </p>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <BudgetChart />
        <SpendingChart />
      </div>

      {/* Category Overview */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Category Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {budget.categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setShowExpenseForm(true)}
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-green-100 rounded-lg">
              <Plus className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Add Expense</p>
              <p className="text-sm text-gray-600">Record a new transaction</p>
            </div>
          </button>

          <button
            onClick={() => setShowBudgetSetup(true)}
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-blue-100 rounded-lg">
              <Settings className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Adjust Budget</p>
              <p className="text-sm text-gray-600">Modify your allocations</p>
            </div>
          </button>

          <button
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">View Reports</p>
              <p className="text-sm text-gray-600">Analyze your spending</p>
            </div>
          </button>
        </div>
      </div>

      {/* Modals */}
      {showBudgetSetup && (
        <BudgetSetup 
          onClose={() => setShowBudgetSetup(false)} 
          isEdit={true}
        />
      )}
      
      {showExpenseForm && (
        <ExpenseForm onClose={() => setShowExpenseForm(false)} />
      )}
    </div>
  );
};

export default Dashboard;