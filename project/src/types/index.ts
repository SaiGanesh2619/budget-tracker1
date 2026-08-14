export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  color: string;
  icon: string;
}

export type ExpenseType = 'cash' | 'card' | 'upi' | 'qr' | 'online';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  merchant: string;
  merchantId?: string;
  description?: string;
  date: Date;
  status: 'success' | 'failed' | 'pending';
  paymentMethod: 'qr' | 'manual';
  expenseType: ExpenseType;
}

export interface Budget {
  id: string;
  totalBudget: number;
  categories: Category[];
  totalSpent: number;
  remaining: number;
}

export interface QRPaymentData {
  merchantId: string;
  merchantName: string;
  amount: number;
  category: string;
  description?: string;
}