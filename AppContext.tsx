
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Project, Payment, AuditLog, AppSettings, Role } from './types';
import { INITIAL_MEMBERS, INITIAL_PROJECTS } from './constants';
import { api } from './api';

interface AppContextType {
  user: User | null;
  members: User[];
  projects: Project[];
  payments: Payment[];
  auditLogs: AuditLog[];
  settings: AppSettings;
  loading: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  setLanguage: (lang: 'EN' | 'BN') => void;
  submitPayment: (paymentData: Omit<Payment, 'id' | 'status'>) => Promise<{ success: boolean; message: string }>;
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (project: Project) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;
  deletePayment: (paymentId: string) => Promise<void>;
  updateSettings: (newSettings: AppSettings) => void;
  addAuditLog: (action: string, details: string) => void;
  addUser: (userData: Omit<User, 'id' | 'joinDate'>) => Promise<void>;
  removeUser: (userId: string) => Promise<void>;
  updateUserRole: (userId: string, role: Role) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [members, setMembers] = useState<User[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    language: 'EN',
    targetFund: 660000,
    reserveRate: 0.05,
    monthlyInstallment: 2000
  });

  // Load initial state and handle session
  useEffect(() => {
    const sessionUser = localStorage.getItem('fct_session_user');
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }

    const savedSettings = localStorage.getItem('fct_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }

    // For Demo: Use local storage if API fails or isn't connected
    const savedMembers = localStorage.getItem('fct_members');
    setMembers(savedMembers ? JSON.parse(savedMembers) : INITIAL_MEMBERS);

    const savedProjects = localStorage.getItem('fct_projects');
    setProjects(savedProjects ? JSON.parse(savedProjects) : INITIAL_PROJECTS);

    const savedPayments = localStorage.getItem('fct_payments');
    if (savedPayments) setPayments(JSON.parse(savedPayments));
  }, []);

  // Persist local state for demo purposes
  useEffect(() => {
    localStorage.setItem('fct_members', JSON.stringify(members));
    localStorage.setItem('fct_payments', JSON.stringify(payments));
    localStorage.setItem('fct_projects', JSON.stringify(projects));
    localStorage.setItem('fct_settings', JSON.stringify(settings));
  }, [members, payments, projects, settings]);

  const login = async (email: string, password?: string): Promise<boolean> => {
    setLoading(true);
    try {
      // In a real app: const response = await api.auth.login({ email, password });
      // For now, we simulate with our INITIAL_MEMBERS
      const foundUser = members.find(m => m.email === email && (m.password === password || !password));
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('fct_session_user', JSON.stringify(foundUser));
        addAuditLog('Login', `User ${foundUser.name} logged in.`);
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fct_session_user');
    localStorage.removeItem('fct_token');
  };

  const setLanguage = (lang: 'EN' | 'BN') => {
    setSettings(prev => ({ ...prev, language: lang }));
  };

  const addUser = async (userData: Omit<User, 'id' | 'joinDate'>) => {
    const newUser: User = {
      ...userData,
      id: `u-${Date.now()}`,
      joinDate: new Date().toISOString().split('T')[0]
    };
    setMembers(prev => [...prev, newUser]);
    addAuditLog('User Created', `Admin created new user profile for ${newUser.name}.`);
  };

  const removeUser = async (userId: string) => {
    const userToRemove = members.find(m => m.id === userId);
    if (!userToRemove || user?.id === userId) return;

    setMembers(prev => prev.filter(m => m.id !== userId));
    addAuditLog('User Removed', `Admin removed user profile: ${userToRemove.name}.`);
  };

  const updateUserRole = async (userId: string, role: Role) => {
    setMembers(prev => prev.map(m => m.id === userId ? { ...m, role } : m));
    addAuditLog('Role Updated', `User ID ${userId} role changed to ${role}.`);
  };

  const addProject = async (projectData: Omit<Project, 'id'>) => {
    const newProject: Project = { ...projectData, id: `p-${Date.now()}` };
    setProjects(prev => [newProject, ...prev]);
    addAuditLog('Project Added', `New project "${newProject.name}" created.`);
  };

  const updateProject = async (project: Project) => {
    setProjects(prev => prev.map(p => p.id === project.id ? project : p));
    addAuditLog('Project Updated', `Project ${project.name} details updated.`);
  };

  const deleteProject = async (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    setProjects(prev => prev.filter(p => p.id !== projectId));
    if (project) addAuditLog('Project Removed', `Admin deleted project: ${project.name}`);
  };

  const deletePayment = async (paymentId: string) => {
    const payment = payments.find(p => p.id === paymentId);
    setPayments(prev => prev.filter(p => p.id !== paymentId));
    if (payment) addAuditLog('Payment Removed', `Admin deleted payment record.`);
  };

  const updateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    addAuditLog('Settings Updated', 'Global application settings modified.');
  };

  const submitPayment = async (paymentData: Omit<Payment, 'id' | 'status'>) => {
    const exists = payments.some(p => 
      p.memberId === paymentData.memberId && 
      p.month === paymentData.month && 
      p.year === paymentData.year &&
      p.status === 'Paid'
    );

    if (exists) return { success: false, message: `Payment already exists for ${paymentData.month}/${paymentData.year}.` };

    const newPayment: Payment = {
      ...paymentData,
      id: `pay-${Date.now()}`,
      status: 'Paid',
    };

    setPayments(prev => [...prev, newPayment]);
    addAuditLog('Contribution Submitted', `${paymentData.amount} BDT submitted by ${user?.name}.`);
    return { success: true, message: 'Contribution submitted successfully!' };
  };

  const addAuditLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user?.id || 'system',
      userName: user?.name || 'System',
      action,
      timestamp: new Date().toISOString(),
      details
    };
    setAuditLogs(prev => [newLog, ...prev].slice(0, 100));
  };

  return (
    <AppContext.Provider value={{ 
      user, members, projects, payments, auditLogs, settings, loading,
      login, logout, setLanguage, submitPayment, addProject, updateProject, deleteProject, deletePayment, updateSettings, addAuditLog, addUser, removeUser, updateUserRole
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
