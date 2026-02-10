
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  FileText, 
  ShieldCheck, 
  Settings,
  TrendingUp,
  Wallet,
  PiggyBank,
  History
} from 'lucide-react';

export const TRANSLATIONS = {
  EN: {
    dashboard: 'Dashboard',
    members: 'Members',
    projects: 'Projects',
    reports: 'Reports',
    policies: 'Policies',
    admin: 'Admin Panel',
    totalCollected: 'Total Collected',
    totalInvested: 'Total Invested',
    totalProfit: 'Total Profit',
    reserveFund: 'Reserve Fund',
    netFund: 'Net Available Fund',
    progressToGoal: 'Progress to Property Target',
    bdt: 'BDT',
    paid: 'Paid',
    pending: 'Pending',
    overdue: 'Overdue',
    addProject: 'Add Project',
    sector: 'Sector',
    invested: 'Invested',
    roi: 'ROI',
    status: 'Status',
    actions: 'Actions',
    login: 'Login',
    logout: 'Logout',
    language: 'Language',
  },
  BN: {
    dashboard: 'ড্যাশবোর্ড',
    members: 'সদস্যবৃন্দ',
    projects: 'প্রকল্প',
    reports: 'রিপোর্ট',
    policies: 'নীতিমালা',
    admin: 'অ্যাডমিন প্যানেল',
    totalCollected: 'মোট সংগ্রহ',
    totalInvested: 'মোট বিনিয়োগ',
    totalProfit: 'মোট লাভ',
    reserveFund: 'রিজার্ভ ফান্ড',
    netFund: 'নিট তহবিল',
    progressToGoal: 'লক্ষ্যমাত্রার অগ্রগতি',
    bdt: 'টাকা',
    paid: 'পরিশোধিত',
    pending: 'বকেয়া',
    overdue: 'অতীত',
    addProject: 'প্রকল্প যোগ করুন',
    sector: 'খাত',
    invested: 'বিনিয়োগকৃত',
    roi: 'লাভের হার',
    status: 'অবস্থা',
    actions: 'পদক্ষেপ',
    login: 'লগইন',
    logout: 'লগআউট',
    language: 'ভাষা',
  }
};

export const NAVIGATION = [
  { name: 'dashboard', href: '/', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'members', href: '/members', icon: <Users className="w-5 h-5" /> },
  { name: 'projects', href: '/projects', icon: <Briefcase className="w-5 h-5" /> },
  { name: 'reports', href: '/reports', icon: <FileText className="w-5 h-5" /> },
  { name: 'policies', href: '/policies', icon: <ShieldCheck className="w-5 h-5" /> },
  { name: 'admin', href: '/admin', icon: <Settings className="w-5 h-5" /> },
];

export const INITIAL_MEMBERS = [
  { 
    id: '1', 
    name: 'Tariqul', 
    email: 'tariqul@friendcycle.com', 
    password: 'anik@3130', // Admin password remains as previous
    phone: '01711111111', 
    role: 'Admin', 
    joinDate: '2024-01-01' 
  },
  { 
    id: '2', 
    name: 'Suruj', 
    email: 'suruj@friendcycle.com', 
    password: 'FC@Suruj#2026', 
    phone: '01722222222', 
    role: 'Manager', 
    joinDate: '2024-01-01' 
  },
  { 
    id: '3', 
    name: 'Akash', 
    email: 'akash@friendcycle.com', 
    password: 'FC@Akash#2026', 
    phone: '01755555555', 
    role: 'Member', 
    joinDate: '2024-01-01' 
  },
  { 
    id: '4', 
    name: 'Raihan', 
    email: 'raihan@friendcycle.com', 
    password: 'FC@Raihan#2026', 
    phone: '01733333333', 
    role: 'Member', 
    joinDate: '2024-01-01' 
  },
  { 
    id: '5', 
    name: 'Mamun', 
    email: 'mamun@friendcycle.com', 
    password: 'FC@Mamun#2026', 
    phone: '01777777777', 
    role: 'Member', 
    joinDate: '2024-01-01' 
  },
  { 
    id: '6', 
    name: 'Abu Huraira', 
    email: 'huraira@friendcycle.com', 
    password: 'FC@Huraira#2026', 
    phone: '01744444444', 
    role: 'Member', 
    joinDate: '2024-01-01' 
  },
  { 
    id: '7', 
    name: 'Abdul Bari', 
    email: 'abdulbari@friendcycle.com', 
    password: 'FC@AbdulBari#2026', 
    phone: '01766666666', 
    role: 'Member', 
    joinDate: '2024-01-01' 
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 'p1',
    name: 'Agriculture Project (Y1)',
    sector: 'Agriculture',
    investedAmount: 100000,
    expectedRoi: 30,
    actualReturn: 12000,
    startDate: '2024-02-01',
    endDate: '2025-01-31',
    status: 'Active',
    notes: 'Paddy and vegetable cultivation in Mymensingh area.',
    documents: []
  },
  {
    id: 'p2',
    name: 'Fish Farming Contract (Y2)',
    sector: 'Fisheries',
    investedAmount: 150000,
    expectedRoi: 35,
    actualReturn: 0,
    startDate: '2025-02-01',
    endDate: '2026-01-31',
    status: 'Proposed',
    notes: 'Planned long-term contract with local fishery.',
    documents: []
  }
];
