
export type Role = 'Admin' | 'Manager' | 'Member';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone: string;
  role: Role;
  joinDate: string;
  avatar?: string;
}

export type PaymentStatus = 'Paid' | 'Pending' | 'Overdue';
export type PaymentMethod = 'bKash' | 'Nagad' | 'Bank' | 'Cash';

export interface Payment {
  id: string;
  memberId: string;
  month: number; // 1-12
  year: number;
  amount: number;
  status: PaymentStatus;
  paidAt?: string;
  transactionId?: string;
  paymentMethod?: PaymentMethod;
  note?: string;
  receiptUrl?: string;
}

export type ProjectStatus = 'Active' | 'Completed' | 'Proposed';

export interface Project {
  id: string;
  name: string;
  sector: string;
  investedAmount: number;
  expectedRoi: number; // Percentage
  actualReturn: number;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  notes: string;
  documents: string[]; // URLs or base64
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: string;
  details: string;
}

export interface AppSettings {
  language: 'EN' | 'BN';
  targetFund: number;
  reserveRate: number; // e.g., 0.01 for 1%
  monthlyInstallment: number;
}
