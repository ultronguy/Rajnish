import { format, subDays, addDays } from 'date-fns';
import {
  TeamMember, Client, Lead, Task, Project, Meeting, Payment, ChatMessage,
  TaskStatus, TaskPriority, ProjectStatus, LeadStatus, ClientStatus, PaymentStatus, UserRole
} from '../types';

const now = new Date();

export const teamMembers: TeamMember[] = Array.from({ length: 20 }, (_, i) => ({
  id: `tm-${i + 1}`,
  name: `Team Member ${i + 1}`,
  role: ['Admin', 'Manager', 'Developer', 'Designer', 'Sales', 'Marketing', 'Support'][i % 7] as UserRole,
  email: `member${i + 1}@launchveda.com`,
  avatar: `https://i.pravatar.cc/150?u=tm${i + 1}`,
  status: ['Online', 'Offline', 'Busy'][i % 3] as 'Online' | 'Offline' | 'Busy'
}));

export const clients: Client[] = Array.from({ length: 5 }, (_, i) => ({
  id: `client-${i + 1}`,
  name: `Client Contact ${i + 1}`,
  company: `Company ${String.fromCharCode(65 + i)}`,
  email: `contact@company${String.fromCharCode(65 + i).toLowerCase()}.com`,
  status: ['Onboarding', 'Active', 'Inactive'][i % 3] as ClientStatus,
  onboardingProgress: [20, 100, 50, 80, 100][i % 5]
}));

export const projects: Project[] = Array.from({ length: 5 }, (_, i) => ({
  id: `proj-${i + 1}`,
  name: `Project ${['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'][i]}`,
  clientId: clients[i % clients.length].id,
  status: ['Planning', 'Active', 'On Hold', 'Completed'][i % 4] as ProjectStatus,
  progress: [10, 45, 80, 100, 30][i % 5],
  deadline: format(addDays(now, (i + 1) * 15), 'yyyy-MM-dd')
}));

export const leads: Lead[] = Array.from({ length: 30 }, (_, i) => ({
  id: `lead-${i + 1}`,
  name: `Client Name ${i + 1}`,
  phone: `+1 555-01${i.toString().padStart(2, '0')}`,
  email: `lead${i + 1}@example.com`,
  source: ['Website', 'Instagram', 'Referral', 'LinkedIn'][i % 4],
  category: ['Skincare', 'Perfume', 'Immunity', 'Accessories'][i % 4],
  assignedTo: teamMembers[i % 5].name,
  followUpDate: format(addDays(now, i % 10), 'yyyy-MM-dd'),
  status: ['New Lead', 'Contacted', 'Interested', 'Consultation Offered', 'Payment Pending', 'Consultation Booked', 'Consultation Done', 'Package Offered', 'Converted', 'Follow-up', 'Not Interested'][i % 11] as LeadStatus,
  notes: `Initial contact notes for lead ${i + 1}.`,
}));

export const tasks: Task[] = Array.from({ length: 25 }, (_, i) => ({
  id: `task-${i + 1}`,
  title: `Task ${i + 1}: ${['Design homepage', 'API integration', 'Client follow-up', 'Write documentation', 'Fix bug'][i % 5]}`,
  description: `Detailed description for task ${i + 1}. Ensure all requirements are met.`,
  assigneeId: teamMembers[i % teamMembers.length].id,
  projectId: projects[i % projects.length].id,
  status: ['To Do', 'In Progress', 'Review', 'Done'][i % 4] as TaskStatus,
  priority: ['Low', 'Medium', 'High', 'Urgent'][i % 4] as TaskPriority,
  dueDate: format(addDays(now, (i % 14) - 2), 'yyyy-MM-dd')
}));

export const meetings: Meeting[] = Array.from({ length: 10 }, (_, i) => {
  const meetingDate = addDays(now, Math.floor(i / 2) - 2); // Spread across a few days past and future
  return {
    id: `meet-${i + 1}`,
    title: `${['Weekly Sync', 'Client Demo', 'Project Planning', 'Design Review'][i % 4]} - ${i + 1}`,
    attendeeIds: [teamMembers[0].id, teamMembers[1].id, teamMembers[i % 5 + 2].id],
    startTime: new Date(meetingDate.setHours(10 + (i % 6), 0, 0, 0)).toISOString(),
    endTime: new Date(meetingDate.setHours(11 + (i % 6), 0, 0, 0)).toISOString(),
    type: ['Internal', 'Client', 'Demo'][i % 3] as 'Internal' | 'Client' | 'Demo'
  };
});

export const payments: Payment[] = Array.from({ length: 8 }, (_, i) => ({
  id: `pay-${i + 1}`,
  amount: (i + 1) * 1250,
  clientId: clients[i % clients.length].id,
  status: ['Paid', 'Pending', 'Overdue'][i % 3] as PaymentStatus,
  date: format(subDays(now, i * 5), 'yyyy-MM-dd'),
  invoiceId: `INV-2024-${(i + 1).toString().padStart(3, '0')}`
}));

export const chatMessages: ChatMessage[] = Array.from({ length: 20 }, (_, i) => ({
  id: `msg-${i + 1}`,
  senderId: teamMembers[i % 5].id, // Only use a few team members for chat
  content: `This is a sample chat message ${i + 1}. Hope everyone is doing well!`,
  timestamp: new Date(now.getTime() - (20 - i) * 1000 * 60 * 30).toISOString() // Every 30 mins
}));
