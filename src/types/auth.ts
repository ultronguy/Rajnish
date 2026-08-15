export type Role = 
  | 'SUPER_ADMIN'
  | 'CEO'
  | 'SALES_HEAD'
  | 'SALES_EXECUTIVE'
  | 'PERFORMANCE_MARKETER'
  | 'PROJECT_MANAGER'
  | 'CLIENT_COORDINATOR'
  | 'CREATIVE_HEAD'
  | 'GRAPHIC_DESIGNER'
  | 'VIDEO_EDITOR'
  | 'IT_HEAD'
  | 'DEVELOPER'
  | 'SOCIAL_MEDIA_MANAGER'
  | 'ECOMMERCE_EXPERT'
  | 'LEGAL_EXPERT'
  | 'MANUFACTURING_EXPERT'
  | 'ACCOUNTANT'
  | 'HR_MANAGER'
  | 'CLIENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  department: string;
  status: 'active' | 'inactive';
  joiningDate: string;
}

export type ViewType = 'dashboard' | 'leads' | 'consultations' | 'sales' | 'clients' | 'onboarding' | 'projects' | 'tasks' | 'calendar' | 'chat' | 'files' | 'payments' | 'reports' | 'hr' | 'client-portal' | 'settings';

export const ROLE_ACCESS: Record<Role, ViewType[]> = {
  SUPER_ADMIN: ['dashboard', 'leads', 'consultations', 'sales', 'clients', 'onboarding', 'projects', 'tasks', 'calendar', 'chat', 'files', 'payments', 'reports', 'hr', 'client-portal', 'settings'],
  CEO: ['dashboard', 'consultations', 'clients', 'projects', 'tasks', 'calendar', 'chat', 'reports'],
  SALES_HEAD: ['dashboard', 'leads', 'consultations', 'sales', 'clients', 'tasks', 'calendar', 'chat', 'reports'],
  SALES_EXECUTIVE: ['dashboard', 'leads', 'consultations', 'sales', 'tasks', 'calendar', 'chat'],
  PERFORMANCE_MARKETER: ['dashboard', 'leads', 'reports', 'tasks', 'calendar', 'chat'],
  PROJECT_MANAGER: ['dashboard', 'clients', 'onboarding', 'projects', 'tasks', 'calendar', 'chat', 'files', 'reports'],
  CLIENT_COORDINATOR: ['dashboard', 'clients', 'onboarding', 'projects', 'tasks', 'calendar', 'chat', 'files'],
  CREATIVE_HEAD: ['dashboard', 'projects', 'tasks', 'calendar', 'chat', 'files', 'reports'],
  GRAPHIC_DESIGNER: ['dashboard', 'projects', 'tasks', 'chat', 'files'],
  VIDEO_EDITOR: ['dashboard', 'projects', 'tasks', 'chat', 'files'],
  IT_HEAD: ['dashboard', 'projects', 'tasks', 'calendar', 'chat', 'files', 'reports', 'settings'],
  DEVELOPER: ['dashboard', 'projects', 'tasks', 'chat', 'files'],
  SOCIAL_MEDIA_MANAGER: ['dashboard', 'projects', 'tasks', 'calendar', 'chat', 'files'],
  ECOMMERCE_EXPERT: ['dashboard', 'projects', 'tasks', 'files', 'chat'],
  LEGAL_EXPERT: ['dashboard', 'projects', 'tasks', 'files', 'chat'],
  MANUFACTURING_EXPERT: ['dashboard', 'projects', 'tasks', 'files', 'chat'],
  ACCOUNTANT: ['dashboard', 'payments', 'clients', 'files', 'reports', 'chat'],
  HR_MANAGER: ['dashboard', 'hr', 'tasks', 'calendar', 'reports', 'chat'],
  CLIENT: ['client-portal', 'files', 'payments', 'chat']
};

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Super Admin', email: 'superadmin@launchveda.com', role: 'SUPER_ADMIN', avatar: 'https://i.pravatar.cc/150?u=superadmin', department: 'Management', status: 'active', joiningDate: '2023-01-01' },
  { id: '2', name: 'CEO', email: 'ceo@launchveda.com', role: 'CEO', avatar: 'https://i.pravatar.cc/150?u=ceo', department: 'Management', status: 'active', joiningDate: '2023-01-01' },
  { id: '3', name: 'Sales Head', email: 'saleshead@launchveda.com', role: 'SALES_HEAD', avatar: 'https://i.pravatar.cc/150?u=saleshead', department: 'Sales', status: 'active', joiningDate: '2023-02-01' },
  { id: '4', name: 'Sales Exec', email: 'sales@launchveda.com', role: 'SALES_EXECUTIVE', avatar: 'https://i.pravatar.cc/150?u=sales', department: 'Sales', status: 'active', joiningDate: '2023-03-01' },
  { id: '5', name: 'Performance Marketer', email: 'marketing@launchveda.com', role: 'PERFORMANCE_MARKETER', avatar: 'https://i.pravatar.cc/150?u=marketing', department: 'Marketing', status: 'active', joiningDate: '2023-04-01' },
  { id: '6', name: 'Project Manager', email: 'pm@launchveda.com', role: 'PROJECT_MANAGER', avatar: 'https://i.pravatar.cc/150?u=pm', department: 'Operations', status: 'active', joiningDate: '2023-05-01' },
  { id: '7', name: 'Client Coordinator', email: 'coordinator@launchveda.com', role: 'CLIENT_COORDINATOR', avatar: 'https://i.pravatar.cc/150?u=coordinator', department: 'Operations', status: 'active', joiningDate: '2023-06-01' },
  { id: '8', name: 'Creative Head', email: 'creative@launchveda.com', role: 'CREATIVE_HEAD', avatar: 'https://i.pravatar.cc/150?u=creative', department: 'Creative', status: 'active', joiningDate: '2023-07-01' },
  { id: '9', name: 'Graphic Designer', email: 'designer@launchveda.com', role: 'GRAPHIC_DESIGNER', avatar: 'https://i.pravatar.cc/150?u=designer', department: 'Creative', status: 'active', joiningDate: '2023-08-01' },
  { id: '10', name: 'Video Editor', email: 'video@launchveda.com', role: 'VIDEO_EDITOR', avatar: 'https://i.pravatar.cc/150?u=video', department: 'Creative', status: 'active', joiningDate: '2023-09-01' },
  { id: '11', name: 'IT Head', email: 'ithead@launchveda.com', role: 'IT_HEAD', avatar: 'https://i.pravatar.cc/150?u=ithead', department: 'IT', status: 'active', joiningDate: '2023-10-01' },
  { id: '12', name: 'Developer', email: 'developer@launchveda.com', role: 'DEVELOPER', avatar: 'https://i.pravatar.cc/150?u=developer', department: 'IT', status: 'active', joiningDate: '2023-11-01' },
  { id: '13', name: 'Social Media Manager', email: 'social@launchveda.com', role: 'SOCIAL_MEDIA_MANAGER', avatar: 'https://i.pravatar.cc/150?u=social', department: 'Marketing', status: 'active', joiningDate: '2023-12-01' },
  { id: '14', name: 'Ecommerce Expert', email: 'ecommerce@launchveda.com', role: 'ECOMMERCE_EXPERT', avatar: 'https://i.pravatar.cc/150?u=ecommerce', department: 'Operations', status: 'active', joiningDate: '2024-01-01' },
  { id: '15', name: 'Legal Expert', email: 'legal@launchveda.com', role: 'LEGAL_EXPERT', avatar: 'https://i.pravatar.cc/150?u=legal', department: 'Legal', status: 'active', joiningDate: '2024-02-01' },
  { id: '16', name: 'Manufacturing Expert', email: 'manufacturing@launchveda.com', role: 'MANUFACTURING_EXPERT', avatar: 'https://i.pravatar.cc/150?u=manufacturing', department: 'Operations', status: 'active', joiningDate: '2024-03-01' },
  { id: '17', name: 'Accountant', email: 'accounts@launchveda.com', role: 'ACCOUNTANT', avatar: 'https://i.pravatar.cc/150?u=accounts', department: 'Finance', status: 'active', joiningDate: '2024-04-01' },
  { id: '18', name: 'HR Manager', email: 'hr@launchveda.com', role: 'HR_MANAGER', avatar: 'https://i.pravatar.cc/150?u=hr', department: 'HR', status: 'active', joiningDate: '2024-05-01' },
  { id: '19', name: 'Demo Client', email: 'client@demo.com', role: 'CLIENT', avatar: 'https://i.pravatar.cc/150?u=client', department: 'Client', status: 'active', joiningDate: '2024-06-01' },
];
