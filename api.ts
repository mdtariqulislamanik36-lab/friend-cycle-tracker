
const BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('fct_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  auth: {
    login: (credentials: any) => request<any>('/auth/login', { 
      method: 'POST', 
      body: JSON.stringify(credentials) 
    }),
  },
  members: {
    getAll: () => request<any[]>('/members'),
    create: (data: any) => request<any>('/members', { 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),
    delete: (id: string) => request<any>(`/members/${id}`, { 
      method: 'DELETE' 
    }),
  },
  projects: {
    getAll: () => request<any[]>('/projects'),
    create: (data: any) => request<any>('/projects', { 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),
    delete: (id: string) => request<any>(`/projects/${id}`, { 
      method: 'DELETE' 
    }),
  },
  payments: {
    getAll: () => request<any[]>('/payments'),
    create: (data: any) => request<any>('/payments', { 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),
  }
};
