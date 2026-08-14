import React, { useState } from 'react';
import { Plus, Receipt, QrCode, CreditCard, Banknote, Smartphone, Globe } from 'lucide-react';
import { useBudget } from '../../context/BudgetContext';
import { ExpenseType } from '../../types';

interface ExpenseFormProps {
  onClose: () => void;
  initialData?: {
    merchant?: string;
    amount?: number;
    category?: string;
    description?: string;
    expenseType?: ExpenseType;
  };
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onClose, initialData }) => {
  const { budget, addTransaction } = useBudget();
  
  const [formData, setFormData] = useState({
    merchant: initialData?.merchant || '',
    amount: initialData?.amount?.toString() || '',
    category: initialData?.category || '',
    description: initialData?.description || '',
    expenseType: initialData?.expenseType || 'cash' as ExpenseType
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const expenseTypes = [
    { id: 'cash', label: 'Cash Payment', icon: Banknote, color: 'bg-green-100 text-green-600', description: 'Physical cash transaction' },
    { id: 'card', label: 'Card Payment', icon: CreditCard, color: 'bg-blue-100 text-blue-600', description: 'Credit or debit card' },
    { id: 'upi', label: 'UPI Payment', icon: Smartphone, color: 'bg-purple-100 text-purple-600', description: 'UPI apps like GPay, PhonePe' },
    { id: 'qr', label: 'QR Code Payment', icon: QrCode, color: 'bg-orange-100 text-orange-600', description: 'Scanned QR code payment' },
    { id: 'online', label: 'Online Transfer', icon: Globe, color: 'bg-indigo-100 text-indigo-600', description: 'Net banking, wallet' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.merchant || !formData.amount || !formData.category) return;

    setIsSubmitting(true);
    
    try {
      addTransaction({
        merchant: formData.merchant,
        amount: parseFloat(formData.amount),
        category: formData.category,
        description: formData.description || undefined,
        expenseType: formData.expenseType,
        status: 'success',
        paymentMethod: formData.expenseType === 'qr' ? 'qr' : 'manual'
      });

      onClose();
    } catch (error) {
      console.error('Error adding expense:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!budget) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Receipt className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Add New Expense</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Expense Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Payment Method *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {expenseTypes.map((type) => {
                const IconComponent = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, expenseType: type.id as ExpenseType }))}
                    className={`p-4 border-2 rounded-lg transition-all text-left ${
                      formData.expenseType === type.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${type.color} flex-shrink-0`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{type.label}</p>
                        <p className="text-xs text-gray-500 mt-1">{type.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="merchant" className="block text-sm font-medium text-gray-700 mb-2">
                Merchant/Store Name *
              </label>
              <input
                type="text"
                id="merchant"
                name="merchant"
                value={formData.merchant}
                onChange={handleInputChange}
                placeholder="e.g., Starbucks, Amazon, Local Store"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                Amount (₹) *
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select a category</option>
              {budget.categories.map(category => (
                <option key={category.id} value={category.name}>
                  {category.name} (₹{(category.allocated - category.spent).toLocaleString()} remaining)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Add any additional details about this expense..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Budget Impact Preview */}
          {formData.category && formData.amount && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Budget Impact Preview</h4>
              {(() => {
                const category = budget.categories.find(c => c.name === formData.category);
                const amount = parseFloat(formData.amount) || 0;
                if (category) {
                  const newSpent = category.spent + amount;
                  const remaining = category.allocated - newSpent;
                  const percentage = (newSpent / category.allocated) * 100;
                  
                  return (
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Current spent:</span>
                        <span className="font-medium">₹{category.spent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">After this expense:</span>
                        <span className="font-medium">₹{newSpent.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full transition-all ${
                            percentage > 100 ? 'bg-red-500' : percentage > 90 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className={`font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          Remaining: ₹{remaining.toLocaleString()}
                        </span>
                        <span className="text-gray-600">
                          {percentage.toFixed(1)}% of budget used
                        </span>
                      </div>
                      {percentage > 100 && (
                        <div className="flex items-center space-x-2 text-red-600 text-sm font-medium bg-red-50 p-2 rounded">
                          <span>⚠️</span>
                          <span>This expense will exceed your category budget by ₹{Math.abs(remaining).toLocaleString()}!</span>
                        </div>
                      )}
                      {percentage > 90 && percentage <= 100 && (
                        <div className="flex items-center space-x-2 text-yellow-600 text-sm font-medium bg-yellow-50 p-2 rounded">
                          <span>⚠️</span>
                          <span>This will use {percentage.toFixed(1)}% of your category budget.</span>
                        </div>
                      )}
                    </div>
                  );
                }
                return null;
              })()}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting || !formData.merchant || !formData.amount || !formData.category}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{isSubmitting ? 'Adding...' : 'Add Expense'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;