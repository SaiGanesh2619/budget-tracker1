import React, { useState } from 'react';
import { QrCode, Scan, History } from 'lucide-react';
import QRScanner from '../components/QR/QRScanner';
import ExpenseForm from '../components/Expenses/ExpenseForm';
import { useBudget } from '../context/BudgetContext';

const QRPay: React.FC = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [qrData, setQrData] = useState<any>(null);
  const { addTransaction, transactions } = useBudget();

  const recentQRTransactions = transactions
    .filter(t => t.paymentMethod === 'qr')
    .slice(0, 5);

  const handleQRScan = (data: string) => {
    try {
      const paymentData = JSON.parse(data);
      
      // Set QR data and show expense form for confirmation
      setQrData({
        merchant: paymentData.merchantName,
        amount: paymentData.amount,
        category: paymentData.category,
        description: paymentData.description,
        expenseType: 'qr'
      });
      
      setShowScanner(false);
      setShowExpenseForm(true);
    } catch (error) {
      // If QR data is invalid, still allow manual entry
      console.error('Invalid QR code data:', error);
      setShowScanner(false);
      setShowExpenseForm(true);
    }
  };

  const handleExpenseFormClose = () => {
    setShowExpenseForm(false);
    setQrData(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">QR Pay</h1>
        <p className="text-gray-600">Scan QR codes for instant expense tracking</p>
      </div>

      {/* Main QR Scanner Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center space-y-6">
          <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
            <QrCode className="w-12 h-12 text-blue-600" />
          </div>
          
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Ready to Scan</h2>
            <p className="text-gray-600">
              Point your camera at a QR code to automatically track your expense
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowScanner(true)}
              className="flex items-center space-x-3 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Scan className="w-6 h-6" />
              <span className="text-lg font-medium">Scan QR Code</span>
            </button>
            
            <button
              onClick={() => setShowExpenseForm(true)}
              className="flex items-center space-x-3 bg-gray-600 text-white px-8 py-4 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <QrCode className="w-6 h-6" />
              <span className="text-lg font-medium">Manual Entry</span>
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <QrCode className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Instant Tracking</h3>
          <p className="text-gray-600 text-sm">
            Expenses are automatically recorded when you scan QR codes
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Scan className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Smart Categorization</h3>
          <p className="text-gray-600 text-sm">
            Transactions are automatically sorted into the right budget categories
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <History className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Real-time Updates</h3>
          <p className="text-gray-600 text-sm">
            Your budget and spending are updated instantly after each scan
          </p>
        </div>
      </div>

      {/* Recent QR Transactions */}
      {recentQRTransactions.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent QR Payments</h2>
            <p className="text-gray-600">Your latest QR code transactions</p>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {recentQRTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <QrCode className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.merchant}</p>
                      <p className="text-sm text-gray-500">{transaction.category}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹{transaction.amount.toLocaleString()}</p>
                    <p className={`text-sm ${
                      transaction.status === 'success' ? 'text-green-600' : 
                      transaction.status === 'failed' ? 'text-red-600' : 'text-yellow-600'
                    }`}>
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* How it Works */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">How QR Pay Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
              1
            </div>
            <p className="text-sm text-gray-700">Scan the merchant's QR code</p>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
              2
            </div>
            <p className="text-sm text-gray-700">Review and confirm payment details</p>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
              3
            </div>
            <p className="text-sm text-gray-700">Expense is logged and budget updated</p>
          </div>
        </div>
      </div>

      {/* QR Scanner Modal */}
      {showScanner && (
        <QRScanner
          onScan={handleQRScan}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* Expense Form Modal */}
      {showExpenseForm && (
        <ExpenseForm 
          onClose={handleExpenseFormClose}
          initialData={qrData}
        />
      )}
    </div>
  );
};

export default QRPay;