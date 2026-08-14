import React from 'react';
import { Category } from '../../types';
import * as Icons from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const IconComponent = (Icons as any)[category.icon] || Icons.Circle;
  const spentPercentage = (category.spent / category.allocated) * 100;
  const remaining = category.allocated - category.spent;
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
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
          <h3 className="font-semibold text-gray-900">{category.name}</h3>
        </div>
        <span className="text-sm text-gray-500">
          {spentPercentage.toFixed(0)}% of budget
        </span>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Spent: ₹{category.spent.toLocaleString()}</span>
          <span className="text-gray-600">Budget: ₹{category.allocated.toLocaleString()}</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{ 
              width: `${Math.min(spentPercentage, 100)}%`,
              backgroundColor: spentPercentage > 100 ? '#EF4444' : category.color
            }}
          />
        </div>
        
        <div className="flex justify-between items-center">
          <span className={`text-sm font-medium ${
            remaining >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            Remaining: ₹{remaining.toLocaleString()}
          </span>
          {spentPercentage > 90 && (
            <span className="text-xs text-red-600 font-medium">
              {spentPercentage > 100 ? 'Over budget!' : 'Almost over!'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;