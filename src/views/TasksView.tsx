import React, { useState } from 'react';
import { 
  CheckSquare, Clock, AlertCircle, Plus, Search, Filter, 
  MessageSquare, Paperclip, Calendar, User, Briefcase, 
  AlignLeft, MoreVertical, X, Upload, Trash2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { TaskPriority, TaskStatus } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../contexts/AuthContext';

interface ExtendedTask {
  id: string;
  title: string;
  description: string;
  assignedBy: string;
  assignedTo: string;
  department: string;
  clientProject: string;
  startDate: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus | 'Client Approval' | 'Delayed';
  attachments: { id: string; name: string }[];
  comments: { id: string; user: string; text: string; date: string }[];
  clientUpdate: string;
}

const MOCK_TASKS: ExtendedTask[] = [
  {
    id: 't-1',
    title: 'Finalize brand guidelines',
    description: 'Review and approve the final brand guidelines document for La’ora Skincare before sending to the client.',
    assignedBy: 'Rajnish',
    assignedTo: 'Designer',
    department: 'Design',
    clientProject: 'La’ora Skincare',
    startDate: '2026-06-01',
    dueDate: '2026-06-10',
    priority: 'High',
    status: 'In Progress',
    attachments: [{ id: 'a-1', name: 'Brand_Guidelines_v3.pdf' }],
    comments: [{ id: 'c-1', user: 'Rajnish', text: 'Please ensure logo spacing is correct.', date: '2026-06-05T10:00:00Z' }],
    clientUpdate: 'We are currently polishing the brand typography and colors.'
  },
  {
    id: 't-2',
    title: 'Deploy new landing page',
    description: 'Push the new landing page for Aromus Perfume to production.',
    assignedBy: 'Sarah Jenkins',
    assignedTo: 'Developer',
    department: 'Engineering',
    clientProject: 'Aromus Perfume',
    startDate: '2026-06-05',
    dueDate: '2026-06-12',
    priority: 'Urgent',
    status: 'To Do',
    attachments: [],
    comments: [],
    clientUpdate: 'Pending deployment this week.'
  },
  {
    id: 't-3',
    title: 'Draft Q3 Marketing Strategy',
    description: 'Create the initial draft for Ayurveda Shots Q3 marketing initiatives.',
    assignedBy: 'Rajnish',
    assignedTo: 'Sarah Jenkins',
    department: 'Marketing',
    clientProject: 'Ayurveda Shots',
    startDate: '2026-06-02',
    dueDate: '2026-06-15',
    priority: 'Medium',
    status: 'Review',
    attachments: [{ id: 'a-2', name: 'Q3_Strategy_Draft.docx' }],
    comments: [{ id: 'c-2', user: 'Sarah Jenkins', text: 'Added influencer budget.', date: '2026-06-06T14:30:00Z' }],
    clientUpdate: 'Drafting strategy documents internally.'
  }
];

export default function TasksView() {
  const { user } = useAuth();
  const [tasks, setTasks] = useLocalStorage<ExtendedTask[]>('veda-tasks-data', MOCK_TASKS);
  
  // Filters
  const [search, setSearch] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterProject, setFilterProject] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterDueDate, setFilterDueDate] = useState('');

  // Modal State
  const [selectedTask, setSelectedTask] = useState<ExtendedTask | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newComment, setNewComment] = useState('');

  if (!user) return null;

  // Determine allowed tasks based on role
  const isLimitedView = ['GRAPHIC_DESIGNER', 'VIDEO_EDITOR', 'DEVELOPER'].includes(user.role);
  
  const accessibleTasks = isLimitedView 
    ? tasks.filter(t => t.assignedTo.toLowerCase().includes(user.name.split(' ')[0].toLowerCase()) || t.assignedTo === user.name)
    : tasks;

  const teamMembers = Array.from(new Set(accessibleTasks.map(t => t.assignedTo))).filter(Boolean);
  const projects = Array.from(new Set(accessibleTasks.map(t => t.clientProject))).filter(Boolean);
  
  const filteredTasks = accessibleTasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
    const matchAssignee = filterAssignee ? t.assignedTo === filterAssignee : true;
    const matchProject = filterProject ? t.clientProject === filterProject : true;
    const matchPriority = filterPriority ? t.priority === filterPriority : true;
    
    let matchDate = true;
    if (filterDueDate) {
      const taskDate = new Date(t.dueDate).toISOString().split('T')[0];
      matchDate = taskDate === filterDueDate;
    }

    return matchSearch && matchAssignee && matchProject && matchPriority && matchDate;
  });

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTask) {
      const isExisting = tasks.find(t => t.id === selectedTask.id);
      if (isExisting) {
        setTasks(prev => prev.map(t => t.id === selectedTask.id ? selectedTask : t));
      } else {
        setTasks(prev => [selectedTask, ...prev]);
      }
    }
    setIsModalOpen(false);
  };

  const handleDeleteTask = () => {
    if (selectedTask && confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== selectedTask.id));
      setIsModalOpen(false);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedTask) return;
    const comment = { id: Date.now().toString(), user: user.name, text: newComment, date: new Date().toISOString() };
    setSelectedTask({ ...selectedTask, comments: [...selectedTask.comments, comment] });
    setNewComment('');
  };

  const updateSelectedTask = (field: keyof ExtendedTask, value: any) => {
    if (selectedTask) setSelectedTask({ ...selectedTask, [field]: value });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-100 text-red-700 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Low': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'To Do': return 'bg-slate-100 text-slate-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Review': return 'bg-purple-100 text-purple-700';
      case 'Client Approval': return 'bg-amber-100 text-amber-700';
      case 'Done': return 'bg-emerald-100 text-emerald-700';
      case 'Delayed': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      
      {/* Header & Filters */}
      <div className="bg-white/60 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm p-4 sm:p-5 shrink-0 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <h2 className="text-[20px] font-bold text-slate-800">Tasks</h2>
          <button 
            onClick={() => {
              setSelectedTask({
                id: `t-${Date.now()}`, title: '', description: '', assignedBy: 'Current User',
                assignedTo: '', department: '', clientProject: '', startDate: new Date().toISOString().split('T')[0],
                dueDate: new Date().toISOString().split('T')[0], priority: 'Medium', status: 'To Do',
                attachments: [], comments: [], clientUpdate: ''
              });
              setIsModalOpen(true);
            }}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" /> New Task
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full border-t border-slate-100 pt-4">
          <div className="relative w-full sm:w-auto sm:flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-800"
            />
          </div>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <select value={filterAssignee} onChange={e => setFilterAssignee(e.target.value)} className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 w-full sm:w-auto">
              <option value="">All Team</option>
              {teamMembers.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select value={filterProject} onChange={e => setFilterProject(e.target.value)} className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 w-full sm:w-auto">
              <option value="">All Projects</option>
              {projects.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)} className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 w-full sm:w-auto">
              <option value="">All Priorities</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <input 
              type="date" 
              value={filterDueDate} onChange={e => setFilterDueDate(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 w-full sm:w-auto text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto hidden-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 pb-4 cursor-pointer">
          {filteredTasks.map(task => (
            <div 
              key={task.id}
              onClick={() => { setSelectedTask(task); setIsModalOpen(true); }}
              className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-3 gap-4">
                <h3 className="font-bold text-slate-800 text-[15px] leading-tight group-hover:text-[#913BFF] transition-colors">{task.title}</h3>
                <span className={cn("px-2 py-0.5 rounded text-[11px] font-bold shrink-0 whitespace-nowrap", getPriorityColor(task.priority))}>
                  {task.priority}
                </span>
              </div>
              
              <p className="text-[13px] text-slate-500 line-clamp-2 mb-4 leading-relaxed">{task.description}</p>
              
              <div className="mt-auto space-y-3">
                <div className="flex items-center gap-2 text-[12px] bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-100">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold text-slate-700 truncate">{task.clientProject}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[12px] font-medium text-slate-600 border border-slate-200 px-2 py-1.5 rounded-lg bg-white">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate max-w-[100px]">{task.assignedTo}</span>
                  </div>
                  <span className={cn("px-2.5 py-1 rounded-md text-[11px] font-bold border", getStatusColor(task.status))}>
                    {task.status}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[12px]">
                   <div className="flex items-center gap-1.5 font-medium text-slate-500">
                     <Calendar className="w-3.5 h-3.5" />
                     {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                   </div>
                   <div className="flex items-center gap-3 text-slate-400">
                     {task.attachments.length > 0 && (
                       <div className="flex items-center gap-1"><Paperclip className="w-3.5 h-3.5"/><span>{task.attachments.length}</span></div>
                     )}
                     {task.comments.length > 0 && (
                       <div className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5"/><span>{task.comments.length}</span></div>
                     )}
                   </div>
                </div>
              </div>
            </div>
          ))}
          {filteredTasks.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 font-medium bg-white/50 backdrop-blur-md rounded-[1.5rem] border border-white">
              No tasks found.
            </div>
          )}
        </div>
      </div>

      {/* Task Detail Modal */}
      {isModalOpen && selectedTask && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden">
            
            <div className="flex shrink-0 items-center justify-between px-6 py-5 border-b border-slate-100 bg-white/80 backdrop-blur-md z-10">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">Task Details</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto hidden-scrollbar p-6 bg-slate-50/30">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Column: Main info */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="space-y-4">
                    <input 
                      type="text" 
                      value={selectedTask.title}
                      onChange={e => updateSelectedTask('title', e.target.value)}
                      placeholder="Task Title"
                      className="w-full text-xl font-bold px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20" 
                    />
                    <textarea 
                      rows={4}
                      value={selectedTask.description}
                      onChange={e => updateSelectedTask('description', e.target.value)}
                      placeholder="Add detailed task description..."
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-700 resize-none" 
                    />
                  </div>

                  <div className="bg-white rounded-[1.5rem] border border-slate-100 p-5 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm"><MessageSquare className="w-4 h-4"/> Comments</h3>
                    
                    <div className="space-y-4">
                      {selectedTask.comments.map(c => (
                        <div key={c.id} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-[13px] text-slate-800">{c.user}</span>
                            <span className="text-[11px] text-slate-400">{new Date(c.date).toLocaleString()}</span>
                          </div>
                          <p className="text-[13px] text-slate-600">{c.text}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                       <input 
                         type="text" 
                         value={newComment} onChange={e => setNewComment(e.target.value)}
                         placeholder="Write a comment..." 
                         className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#913BFF] text-[13px]" 
                         onKeyDown={e => e.key === 'Enter' && handleAddComment()}
                       />
                       <button onClick={handleAddComment} className="px-4 py-2 bg-slate-800 text-white font-bold text-[13px] rounded-lg">Post</button>
                    </div>
                  </div>

                  <div className="bg-white rounded-[1.5rem] border border-slate-100 p-5 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm"><Paperclip className="w-4 h-4"/> Attachments</h3>
                    <div className="flex flex-wrap gap-2">
                       {selectedTask.attachments.map(att => (
                         <div key={att.id} className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg border border-indigo-100 text-[12px] font-medium">
                           <Paperclip className="w-3 h-3" /> {att.name}
                         </div>
                       ))}
                       <button className="flex items-center gap-2 bg-slate-50 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-[12px] font-medium transition-colors">
                         <Upload className="w-3 h-3" /> Upload File
                       </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Meta details */}
                <div className="space-y-4">
                  <div className="bg-white rounded-[1.5rem] border border-slate-100 p-5 shadow-sm space-y-4">
                     <div className="space-y-1.5">
                       <label className="text-[11px] font-bold text-slate-500 uppercase">Status</label>
                       <select value={selectedTask.status} onChange={e => updateSelectedTask('status', e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-800 focus:outline-none">
                         <option value="To Do">To Do</option>
                         <option value="In Progress">In Progress</option>
                         <option value="Review">Review</option>
                         <option value="Client Approval">Client Approval</option>
                         <option value="Done">Done</option>
                         <option value="Delayed">Delayed</option>
                       </select>
                     </div>
                     <div className="space-y-1.5">
                       <label className="text-[11px] font-bold text-slate-500 uppercase">Priority</label>
                       <select value={selectedTask.priority} onChange={e => updateSelectedTask('priority', e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-800 focus:outline-none">
                         <option value="Low">Low</option>
                         <option value="Medium">Medium</option>
                         <option value="High">High</option>
                         <option value="Urgent">Urgent</option>
                       </select>
                     </div>
                     <div className="space-y-1.5">
                       <label className="text-[11px] font-bold text-slate-500 uppercase">Assignee</label>
                       <input type="text" value={selectedTask.assignedTo} onChange={e => updateSelectedTask('assignedTo', e.target.value)} placeholder="e.g. Sarah Jenkins" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-800 focus:outline-none" />
                     </div>
                     <div className="space-y-1.5">
                       <label className="text-[11px] font-bold text-slate-500 uppercase">Assigned By</label>
                       <input type="text" value={selectedTask.assignedBy} onChange={e => updateSelectedTask('assignedBy', e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-800 focus:outline-none" />
                     </div>
                     <div className="space-y-1.5">
                       <label className="text-[11px] font-bold text-slate-500 uppercase">Project / Client</label>
                       <input type="text" value={selectedTask.clientProject} onChange={e => updateSelectedTask('clientProject', e.target.value)} placeholder="e.g. La’ora Skincare" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-800 focus:outline-none" />
                     </div>
                     <div className="space-y-1.5">
                       <label className="text-[11px] font-bold text-slate-500 uppercase">Department</label>
                       <input type="text" value={selectedTask.department} onChange={e => updateSelectedTask('department', e.target.value)} placeholder="e.g. Design" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-800 focus:outline-none" />
                     </div>
                     <div className="grid grid-cols-2 gap-3">
                       <div className="space-y-1.5">
                         <label className="text-[11px] font-bold text-slate-500 uppercase">Start Date</label>
                         <input type="date" value={selectedTask.startDate} onChange={e => updateSelectedTask('startDate', e.target.value)} className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[12px] font-medium text-slate-800 focus:outline-none" />
                       </div>
                       <div className="space-y-1.5">
                         <label className="text-[11px] font-bold text-slate-500 uppercase">Due Date</label>
                         <input type="date" value={selectedTask.dueDate} onChange={e => updateSelectedTask('dueDate', e.target.value)} className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[12px] font-medium text-slate-800 focus:outline-none" />
                       </div>
                     </div>
                  </div>

                  <div className="bg-white rounded-[1.5rem] border border-slate-100 p-5 shadow-sm space-y-2 relative overflow-hidden group">
                     <div className="absolute inset-0 bg-[#913BFF]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                     <h3 className="font-bold text-slate-800 text-sm flex items-center justify-between mb-3 relative z-10">Client Update <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-[10px] uppercase">Visible</span></h3>
                     <textarea 
                       rows={3}
                       value={selectedTask.clientUpdate}
                       onChange={e => updateSelectedTask('clientUpdate', e.target.value)}
                       placeholder="Write an update for the client portal..."
                       className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-700 resize-none relative z-10" 
                     />
                  </div>

                </div>

              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-slate-100 bg-white shadow-sm shrink-0 flex justify-between gap-3 z-10">
               <button 
                 onClick={handleDeleteTask}
                 className="px-6 py-2.5 font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-[13px] transition-colors flex justify-center items-center gap-2"
               >
                 <Trash2 className="w-4 h-4"/> Delete
               </button>
               <div className="flex gap-3">
                 <button 
                   onClick={() => setIsModalOpen(false)}
                   className="px-6 py-2.5 font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[13px] transition-colors"
                 >
                   Cancel
                 </button>
                 <button 
                   onClick={handleSaveTask}
                   className="px-6 py-2.5 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md"
                 >
                   Save Task
                 </button>
               </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

