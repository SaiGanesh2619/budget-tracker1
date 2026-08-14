import React, { useState } from 'react';
import { PiggyBank, Plus, X, Save, Info } from 'lucide-react';
import { useBudget } from '../../context/BudgetContext';
import { Category } from '../../types';
import * as Icons from 'lucide-react';

interface BudgetSetupProps {
  onClose: () => void;
  isEdit?: boolean;
}

const BudgetSetup: React.FC<BudgetSetupProps> = ({ onClose, isEdit = false }) => {
  const { budget, setBudget } = useBudget();
  
  const [totalBudget, setTotalBudget] = useState(budget?.totalBudget || 50000);
  const [categories, setCategories] = useState<Category[]>(
    budget?.categories || [
      { id: '1', name: 'Food & Dining', allocated: 15000, spent: 0, color: '#EF4444', icon: 'UtensilsCrossed' },
      { id: '2', name: 'Transportation', allocated: 8000, spent: 0, color: '#10B981', icon: 'Car' },
      { id: '3', name: 'Utilities & Bills', allocated: 12000, spent: 0, color: '#3B82F6', icon: 'Zap' },
      { id: '4', name: 'Shopping', allocated: 10000, spent: 0, color: '#F59E0B', icon: 'ShoppingBag' },
      { id: '5', name: 'Entertainment', allocated: 5000, spent: 0, color: '#8B5CF6', icon: 'Gamepad2' },
    ]
  );

  const availableIcons = [
    'UtensilsCrossed', 'Car', 'Zap', 'ShoppingBag', 'Home', 'Heart', 'Gamepad2',
    'Book', 'Coffee', 'Plane', 'Music', 'Camera', 'Dumbbell', 'Gift',
    'Smartphone', 'Laptop', 'Shirt', 'Fuel', 'Hospital', 'GraduationCap',
    'Briefcase', 'Baby', 'PawPrint', 'Wrench', 'Palette'
  ];

  const availableColors = [
    '#EF4444', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899',
    '#06B6D4', '#84CC16', '#F97316', '#6366F1', '#14B8A6', '#F43F5E',
    '#64748B', '#78716C', '#DC2626', '#059669'
  ];

  const budgetPresets = [
    { name: 'Student Budget', amount: 20000 },
    { name: 'Young Professional', amount: 50000 },
    { name: 'Family Budget', amount: 100000 },
    { name: 'Senior Professional', amount: 150000 }
  ];

  const addCategory = () => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name: '',
      allocated: 0,
      spent: 0,
      color: availableColors[categories.length % availableColors.length],
      icon: availableIcons[categories.length % availableIcons.length]
    };
    setCategories([...categories, newCategory]);
  };

  const updateCategory = (id: string, field: keyof Category, value: any) => {
    setCategories(categories.map(cat => 
      cat.id === id ? { ...cat, [field]: value } : cat
    ));
  };

  const removeCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id));
  };

  const handleSave = () => {
    const validCategories = categories.filter(cat => cat.name.trim() && cat.allocated > 0);
    const totalAllocated = validCategories.reduce((sum, cat) => sum + cat.allocated, 0);
    
    if (validCategories.length === 0) {
      alert('Please add at least one category with a name and budget allocation.');
      return;
    }

    if (totalAllocated > totalBudget) {
      alert('Total category allocations cannot exceed the total budget.');
      return;
    }

    const newBudget = {
      id: budget?.id || '1',
      totalBudget,
      categories: validCategories,
      totalSpent: budget?.totalSpent || 0,
      remaining: totalBudget - (budget?.totalSpent || 0)
    };

    setBudget(newBudget);
    onClose();
  };

  const totalAllocated = categories.reduce((sum, cat) => sum + cat.allocated, 0);
  const remaining = totalBudget - totalAllocated;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <PiggyBank className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                {isEdit ? 'Edit Your Budget' : 'Set Up Your Budget'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Budget Presets */}
          {!isEdit && (
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Quick Start Templates</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {budgetPresets.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => setTotalBudget(preset.amount)}
                    className={`p-3 text-center border-2 rounded-lg transition-all ${
                      totalBudget === preset.amount
                        ? 'border-blue-500 bg-blue-100'
                        : 'border-blue-200 hover:border-blue-300 bg-white'
                    }`}
                  >
                    <p className="font-medium text-blue-900">{preset.name}</p>
                    <p className="text-sm text-blue-700">₹{preset.amount.toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Total Budget */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Budget</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Monthly Budget (₹)
                </label>
                <input
                  type="number"
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  step="1000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Allocated
                </label>
                <div className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900">
                  ₹{totalAllocated.toLocaleString()}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unallocated
                </label>
                <div className={`px-3 py-2 bg-white border border-gray-300 rounded-lg font-medium ${
                  remaining >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ₹{remaining.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Budget Categories</h3>
              <button
                onClick={addCategory}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="space-y-4">
              {categories.map((category, index) => {
                const IconComponent = (Icons as any)[category.icon] || Icons.Circle;
                
                return (
                  <div key={category.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category Name
                        </label>
                        <input
                          type="text"
                          value={category.name}
                          onChange={(e) => updateCategory(category.id, 'name', e.target.value)}
                          placeholder="e.g., Food & Dining"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Budget (₹)
                        </label>
                        <input
                          type="number"
                          value={category.allocated}
                          onChange={(e) => updateCategory(category.id, 'allocated', Number(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          min="0"
                          step="100"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Icon
                        </label>
                        <select
                          value={category.icon}
                          onChange={(e) => updateCategory(category.id, 'icon', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {availableIcons.map(icon => (
                            <option key={icon} value={icon}>{icon}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Color
                        </label>
                        <div className="flex flex-wrap gap-1">
                          {availableColors.slice(0, 8).map(color => (
                            <button
                              key={color}
                              onClick={() => updateCategory(category.id, 'color', color)}
                              className={`w-6 h-6 rounded-full border-2 ${
                                category.color === color ? 'border-gray-800' : 'border-gray-300'
                              }`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-center">
                        <div 
                          className="p-3 rounded-lg"
                          style={{ backgroundColor: category.color + '20' }}
                        >
                          <IconComponent 
                            className="w-6 h-6" 
                            style={{ color: category.color }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={() => removeCategory(category.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Budget Tips */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Budget Planning Tips</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings</li>
                  <li>• Keep some budget unallocated for unexpected expenses</li>
                  <li>• Review and adjust your budget monthly based on spending patterns</li>
                  <li>• Start conservative and adjust upward as you track your actual spending</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {remaining < 0 && (
                <span className="text-red-600 font-medium">
                  Over-allocated by ₹{Math.abs(remaining).toLocaleString()}
                </span>
              )}
              {remaining > 0 && (
                <span className="text-green-600 font-medium">
                  ₹{remaining.toLocaleString()} unallocated
                </span>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Budget</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetSetup;