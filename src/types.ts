export type UserRole = 'Admin' | 'Manager' | 'Developer' | 'Designer' | 'Sales' | 'Marketing' | 'Support';
export type TaskStatus = 'To Do' | 'In Progress' | 'Review' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type ProjectStatus = 'Planning' | 'Active' | 'On Hold' | 'Completed';
export type LeadStatus = 'New Lead' | 'Contacted' | 'Interested' | 'Consultation Offered' | 'Payment Pending' | 'Consultation Booked' | 'Consultation Done' | 'Package Offered' | 'Converted' | 'Follow-up' | 'Not Interested';
export type ClientStatus = 'Onboarding' | 'Active' | 'Inactive';
export type PaymentStatus = 'Paid' | 'Pending' | 'Overdue' | 'Received';

export type ConsultationStatus = 'Scheduled' | 'Completed' | 'Cancelled' | 'Rescheduled';
export type ClosingStatus = 'Moved to Sales' | 'Lost' | 'Follow-up' | 'Pending';

export interface Consultation {
  id: string;
  clientName: string;
  paymentStatus: PaymentStatus;
  assignedExpert: string;
  meetingDate: string;
  meetingTime: string;
  meetLink: string;
  notes: string;
  recommendation: string;
  suggestedPackage: string;
  closingStatus: ClosingStatus;
  status: ConsultationStatus;
}

export interface TeamMember {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
  status: 'Online' | 'Offline' | 'Busy';
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  status: ClientStatus;
  onboardingProgress: number;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  category: string;
  assignedTo: string;
  followUpDate: string;
  status: LeadStatus;
  notes: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  projectId: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  status: ProjectStatus;
  progress: number;
  deadline: string;
}

export interface Meeting {
  id: string;
  title: string;
  attendeeIds: string[];
  startTime: string;
  endTime: string;
  type: 'Internal' | 'Client' | 'Demo';
}

export interface Payment {
  id: string;
  amount: number;
  clientId: string;
  status: PaymentStatus;
  date: string;
  invoiceId: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
}
