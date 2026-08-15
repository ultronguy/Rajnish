import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Briefcase, Calendar, Clock, Plus, Search, LayoutGrid, CalendarDays, MoreVertical, Flag, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Client Approval' | 'Completed' | 'Delayed';

interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  assignee: string;
  dueDate: string;
}

const PROJECT_STAGES = [
  'Brand Strategy', 'Brand Name', 'Trademark', 'Social Media Profile Creation', 
  'Logo Design', 'Branding', 'Packaging Design', 'Social Media Post Creation', 
  'Content Calendar', 'Product Formulation', 'Manufacturing', 'Licensing', 
  'Domain Reservation', 'Website Frontend', 'Content Writing', 'Website Backend', 
  'Testing', 'SEO', 'AEO', 'Ecommerce Listing', 'Influencer Marketing', 
  'Brand Endorsement', 'Product Delivery', 'Ongoing Digital Services'
];

const TASK_STATUSES: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Client Approval', 'Completed', 'Delayed'];

const MOCK_TASKS: Task[] = PROJECT_STAGES.map((title, i) => {
  let status: TaskStatus = 'To Do';
  if (i < 3) status = 'Completed';
  else if (i < 5) status = 'In Review';
  else if (i < 7) status = 'In Progress';
  else if (i === 10) status = 'Delayed';
  else if (i === 11) status = 'Client Approval';

  return {
    id: `task-${i}`,
    title,
    status,
    assignee: ['Sarah J.', 'Mike R.', 'Emma T.', 'Rajnish'][i % 4],
    dueDate: new Date(Date.now() + (i * 2 - 5) * 86400000).toISOString().split('T')[0]
  };
});

export default function ProjectsView() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('veda-projects-tasks', MOCK_TASKS);
  const [viewMode, setViewMode] = useState<'kanban' | 'timeline'>('kanban');
  const [activeProject, setActiveProject] = useState('La’ora Skincare Launch');
  
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Partial<Task> | null>(null);

  const openNewTaskModal = () => {
    setEditingTask({
      title: '',
      status: 'To Do',
      assignee: 'Rajnish',
      dueDate: new Date().toISOString().split('T')[0]
    });
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = () => {
    if (editingTask && editingTask.title) {
      if (editingTask.id) {
        setTasks(prev => prev.map(t => t.id === editingTask.id ? editingTask as Task : t));
      } else {
        const newTask: Task = {
          ...editingTask,
          id: `task-${Date.now()}`
        } as Task;
        setTasks(prev => [...prev, newTask]);
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
    }
  };

  const handleDeleteTask = () => {
    if (editingTask && editingTask.id && confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== editingTask.id));
      setIsTaskModalOpen(false);
      setEditingTask(null);
    }
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const sourceStatus = result.source.droppableId as TaskStatus;
    const destStatus = result.destination.droppableId as TaskStatus;

    if (sourceStatus === destStatus && result.source.index === result.destination.index) {
      return;
    }

    const newTasks = [...tasks];
    const draggedTaskIndex = newTasks.findIndex(t => t.id === result.draggableId);
    
    if (draggedTaskIndex === -1) return;
    
    const task = newTasks[draggedTaskIndex];
    task.status = destStatus;
    
    // In a real app we'd reorder them based on indices, but for this demo, 
    // updating the status visually moves it. We can rely on rendering filtered lists.
    setTasks(newTasks);
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'To Do': return 'bg-slate-100 text-slate-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'In Review': return 'bg-purple-100 text-purple-700';
      case 'Client Approval': return 'bg-amber-100 text-amber-700';
      case 'Completed': return 'bg-emerald-100 text-emerald-700';
      case 'Delayed': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm shrink-0">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-slate-100">
            <Briefcase className="w-4 h-4 text-[#913BFF]" />
            <select 
              value={activeProject}
              onChange={(e) => setActiveProject(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-[14px] font-bold text-slate-800"
            >
              <option value="La’ora Skincare Launch">La’ora Skincare Launch</option>
              <option value="Aromus Perfume Rebrand">Aromus Perfume Rebrand</option>
            </select>
          </div>

          <div className="flex bg-white rounded-xl shadow-sm border border-slate-100 p-1">
            <button 
              onClick={() => setViewMode('kanban')}
              className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-bold transition-all", viewMode === 'kanban' ? "bg-[#913BFF]/10 text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}
            >
              <LayoutGrid className="w-4 h-4" /> Board
            </button>
            <button 
              onClick={() => setViewMode('timeline')}
              className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-bold transition-all", viewMode === 'timeline' ? "bg-[#913BFF]/10 text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}
            >
              <CalendarDays className="w-4 h-4" /> Timeline
            </button>
          </div>
        </div>

        <button onClick={openNewTaskModal} className="flex items-center gap-2 px-4 py-2.5 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm ml-auto sm:ml-0">
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'kanban' ? (
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="h-full flex gap-6 overflow-x-auto hidden-scrollbar pb-4">
              {TASK_STATUSES.map(status => {
                const columnTasks = tasks.filter(t => t.status === status);
                return (
                  <div key={status} className="flex-shrink-0 w-80 flex flex-col bg-slate-50/60 backdrop-blur-sm rounded-[2rem] p-4 border border-slate-100/50 shadow-sm h-full max-h-full overflow-hidden">
                    <div className="flex items-center justify-between mb-4 px-2 pt-2 shrink-0">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-2.5 h-2.5 rounded-full", getStatusColor(status).replace('text-', 'bg-').split(' ')[0])} />
                        <h3 className="text-[14px] font-bold text-slate-800">{status}</h3>
                      </div>
                      <span className="bg-white text-slate-500 px-2.5 py-0.5 rounded-full text-[12px] font-bold shadow-sm border border-slate-100">{columnTasks.length}</span>
                    </div>

                    <Droppable droppableId={status}>
                      {(provided, snapshot) => (
                        <div 
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          className={cn("flex-1 overflow-y-auto hidden-scrollbar flex flex-col gap-3 min-h-[150px] p-2", snapshot.isDraggingOver ? "bg-slate-100/50 rounded-2xl" : "")}
                        >
                          {columnTasks.map((task, index) => (
                            // @ts-expect-error - key is a valid React prop
                            <Draggable key={task.id} draggableId={task.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={cn("bg-white border border-slate-100 rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-all group", snapshot.isDragging ? "rotate-2 scale-105 shadow-xl" : "")}
                                >
                                  <div className="flex justify-between items-start mb-3">
                                    <h4 className="text-[14px] font-bold text-slate-800 leading-tight pr-4">{task.title}</h4>
                                    <button 
                                      onClick={() => {
                                        setEditingTask(task);
                                        setIsTaskModalOpen(true);
                                      }}
                                      className="text-slate-300 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                                    >
                                      <MoreVertical className="w-4 h-4" />
                                    </button>
                                  </div>
                                  
                                  <div className="flex items-center justify-between mt-4 text-[12px]">
                                    <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded-md border border-slate-100 font-medium text-slate-600">
                                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                      {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                    
                                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#913BFF]/10 text-[#913BFF] font-bold text-[10px] border border-[#913BFF]/20" title={task.assignee}>
                                      {task.assignee.charAt(0)}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>
                );
              })}
            </div>
          </DragDropContext>
        ) : (
          <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] border border-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] h-full overflow-hidden flex flex-col p-6">
            <h3 className="text-[16px] font-bold text-slate-800 mb-6">Project Timeline</h3>
            <div className="flex-1 overflow-y-auto hidden-scrollbar pr-4">
              <div className="relative border-l-2 border-slate-100 ml-4 space-y-8 pb-8">
                {tasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()).map((task, i) => (
                  <div key={task.id} className="relative pl-8 group">
                    <div className={cn("absolute left-[-9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm", getStatusColor(task.status).replace('text-', 'bg-').split(' ')[0])} />
                    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                        <div>
                          <h4 className="text-[15px] font-bold text-slate-800">{task.title}</h4>
                          <p className="text-[13px] text-slate-500 font-medium mt-1">Due: {new Date(task.dueDate).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={cn("px-2.5 py-1 rounded-md text-[11px] font-bold", getStatusColor(task.status))}>{task.status}</span>
                          <div className="flex items-center gap-2 text-[13px] font-medium text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                            <Briefcase className="w-3.5 h-3.5" />
                            {task.assignee}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl relative overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-white/80 backdrop-blur-md">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">
                {editingTask?.id ? 'Edit Task' : 'Add New Task'}
              </h2>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Title</label>
                <input 
                  type="text" 
                  value={editingTask?.title || ''} 
                  onChange={e => setEditingTask({...editingTask, title: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Status</label>
                <select 
                  value={editingTask?.status || 'To Do'}
                  onChange={e => setEditingTask({...editingTask, status: e.target.value as TaskStatus})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                >
                  {TASK_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Assignee</label>
                <input 
                  type="text" 
                  value={editingTask?.assignee || ''} 
                  onChange={e => setEditingTask({...editingTask, assignee: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20" 
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Due Date</label>
                <input 
                  type="date" 
                  value={editingTask?.dueDate?.split('T')[0] || ''} 
                  onChange={e => setEditingTask({...editingTask, dueDate: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20" 
                />
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex justify-between gap-3 shrink-0">
              <button 
                onClick={handleDeleteTask}
                className="px-5 py-2 font-bold text-red-600 bg-white hover:bg-red-50 border border-red-200 rounded-xl text-[13px] transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4"/> Delete
              </button>
              <div className="flex gap-3">
                <button 
                  onClick={() => {
                    setIsTaskModalOpen(false);
                    setEditingTask(null);
                  }}
                  className="px-5 py-2 font-bold text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-[13px] transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveTask}
                  className="px-5 py-2 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
