import React, { useState } from 'react';
import { QrCode, Plus, ArrowLeft } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import QRScanner from '../components/QR/QRScanner';

const Payments: React.FC = () => {
  const { transactions, addTransaction } = useBudget();
  const [showScanner, setShowScanner] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);

  const qrTransactions = transactions.filter(t => t.paymentMethod === 'qr');
  const successfulPayments = qrTransactions.filter(t => t.status === 'success');
  const totalAmount = successfulPayments.reduce((sum, t) => sum + t.amount, 0);
  const successRate = qrTransactions.length > 0 ? (successfulPayments.length / qrTransactions.length) * 100 : 0;

  const handleQRScan = (data: string) => {
    try {
      const paymentData = JSON.parse(data);
      
      addTransaction({
        merchant: paymentData.merchantName,
        merchantId: paymentData.merchantId,
        amount: paymentData.amount,
        category: paymentData.category,
        description: paymentData.description,
        status: Math.random() > 0.2 ? 'success' : 'failed', // 80% success rate for demo
        paymentMethod: 'qr'
      });

      setShowScanner(false);
    } catch (error) {
      console.error('Invalid QR code data:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (showManualEntry) {
    return <ManualPaymentEntry onBack={() => setShowManualEntry(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600">Manage your QR payments and transaction history</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={() => setShowManualEntry(true)}
            className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Set Budget</span>
          </button>
          
          <button
            onClick={() => setShowScanner(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <QrCode className="w-4 h-4" />
            <span>Scan QR</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Payments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{qrTransactions.length}</p>
              <p className="text-sm text-gray-500 mt-1">This month</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <QrCode className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Successful Payments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{successfulPayments.length}</p>
              <p className="text-sm text-gray-500 mt-1">{successRate.toFixed(1)}% success rate</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <QrCode className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">₹{totalAmount.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">Via QR payments</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <QrCode className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Payment History</h2>
          <p className="text-gray-600">Your recent QR code payment transactions</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Merchant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {qrTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                    {transaction.id.slice(0, 8)}...
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {transaction.merchant}
                      </div>
                      {transaction.merchantId && (
                        <div className="text-sm text-gray-500">
                          {transaction.merchantId}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ₹{transaction.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.date.toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                    <br />
                    <span className="text-gray-500">
                      {transaction.date.toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {qrTransactions.length === 0 && (
          <div className="text-center py-12">
            <QrCode className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">No QR payments yet</p>
            <p className="text-gray-400 text-sm">Start scanning QR codes to track your payments automatically</p>
          </div>
        )}
      </div>

      {/* QR Scanner Modal */}
      {showScanner && (
        <QRScanner
          onScan={handleQRScan}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
};

// Manual Payment Entry Component
const ManualPaymentEntry: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const merchants = {
    Food: [
      { name: 'Restaurant', options: ['Restaurant', 'Cafe', 'Food Delivery', 'Street Food'] },
      { name: 'Grocery', options: ['Grocery Store', 'Bakery'] }
    ],
    Transport: [
      { name: 'Ride', options: ['Uber', 'Ola', 'Auto Rickshaw', 'Metro'] },
      { name: 'Fuel', options: ['Bus', 'Petrol Pump'] }
    ],
    Utilities: [
      { name: 'Bills', options: ['Electricity Bill', 'Water Bill', 'Gas Bill', 'Internet Bill'] },
      { name: 'Recharge', options: ['Mobile Recharge'] }
    ],
    Shopping: [
      { name: 'Online', options: ['Amazon', 'Flipkart', 'Local Store'] },
      { name: 'Retail', options: ['Clothing Store', 'Electronics Store'] }
    ],
    Other: [
      { name: 'Services', options: ['Medical', 'Pharmacy', 'ATM', 'Bank'] },
      { name: 'Misc', options: ['Insurance', 'Donation'] }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manual UPI Payment</h1>
          <p className="text-gray-600">Enter merchant details and track your expense</p>
        </div>
      </div>

      {/* Quick Merchant Selection */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Merchant Selection</h3>
        
        <div className="space-y-6">
          {Object.entries(merchants).map(([category, groups]) => (
            <div key={category}>
              <h4 className="font-medium text-gray-900 mb-3">{category}</h4>
              <div className="space-y-3">
                {groups.map((group) => (
                  <div key={group.name}>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">{group.name}</h5>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {group.options.map((option) => (
                        <button
                          key={option}
                          className="p-2 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Payments;