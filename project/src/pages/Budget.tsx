import React, { useState } from 'react';
import { PiggyBank, Edit3, Plus } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import BudgetSetup from '../components/Budget/BudgetSetup';
import * as Icons from 'lucide-react';

const Budget: React.FC = () => {
  const { budget } = useBudget();
  const [showBudgetSetup, setShowBudgetSetup] = useState(false);

  if (!budget) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <PiggyBank className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">No budget set up yet</p>
          <button
            onClick={() => setShowBudgetSetup(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors mx-auto"
          >
            <Plus className="w-5 h-5" />
            <span>Create Your First Budget</span>
          </button>
        </div>
      </div>
    );
  }

  const totalAllocated = budget.categories.reduce((sum, cat) => sum + cat.allocated, 0);
  const totalSpent = budget.categories.reduce((sum, cat) => sum + cat.spent, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget Management</h1>
          <p className="text-gray-600">Set and manage your budget allocations by category</p>
        </div>
        
        <button
          onClick={() => setShowBudgetSetup(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Budget</span>
        </button>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">₹{totalAllocated.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">Monthly allocation</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <PiggyBank className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">₹{totalSpent.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">
                {((totalSpent / totalAllocated) * 100).toFixed(1)}% of budget
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <PiggyBank className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Remaining</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">₹{(totalAllocated - totalSpent).toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">
                {(((totalAllocated - totalSpent) / totalAllocated) * 100).toFixed(1)}% left
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <PiggyBank className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Budget Display */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Category Budgets</h2>
          <p className="text-gray-600">Current budget allocation and spending by category</p>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {budget.categories.map((category) => {
              const IconComponent = (Icons as any)[category.icon] || Icons.Circle;
              const spentPercentage = (category.spent / category.allocated) * 100;

              return (
                <div key={category.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: category.color + '20' }}
                      >
                        <IconComponent 
                          className="w-5 h-5" 
                          style={{ color: category.color }}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{category.name}</h3>
                        <p className="text-sm text-gray-500">
                          ₹{category.spent.toLocaleString()} spent of ₹{category.allocated.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-gray-600">{spentPercentage.toFixed(1)}% used</p>
                      <p className={`text-sm font-medium ${
                        category.allocated - category.spent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        ₹{(category.allocated - category.spent).toLocaleString()} remaining
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${Math.min(spentPercentage, 100)}%`,
                          backgroundColor: spentPercentage > 100 ? '#EF4444' : category.color
                        }}
                      />
                    </div>

                    {spentPercentage > 90 && (
                      <div className="flex items-center justify-center">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          spentPercentage > 100 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {spentPercentage > 100 ? 'Over Budget!' : 'Almost Over Budget!'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Budget Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3">Budget Management Tips</h3>
        <ul className="space-y-2 text-blue-800 text-sm">
          <li>• Review and adjust your budget monthly based on spending patterns</li>
          <li>• Set aside 10-20% of your budget for unexpected expenses</li>
          <li>• Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings</li>
          <li>• Track your expenses regularly to stay within budget limits</li>
        </ul>
      </div>

      {/* Budget Setup Modal */}
      {showBudgetSetup && (
        <BudgetSetup 
          onClose={() => setShowBudgetSetup(false)} 
          isEdit={true}
        />
      )}
    </div>
  );
};

export default Budget;