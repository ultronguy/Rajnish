import React, { useState } from 'react';
import { 
  format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, 
  startOfMonth, endOfMonth, isSameMonth, addMonths, subMonths,
  addWeeks, subWeeks, isToday
} from 'date-fns';
import { Calendar as CalendarIcon, Clock, Users, Video, Plus, ChevronLeft, ChevronRight, View, List, CheckSquare, AlignLeft, Link, FileText, X, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { teamMembers } from '../data/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';

type MeetingType = 'Consultation meeting' | 'Internal project meeting' | 'Client review meeting' | 'Expert meeting' | 'Payment follow-up';

interface Meeting {
  id: string;
  title: string;
  type: MeetingType;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  attendees: string[];
  meetingLink: string;
  notes: string;
  recordingLink: string;
  actionItems: string[];
}

const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'm-1',
    title: 'Brand Strategy Kickoff',
    type: 'Consultation meeting',
    date: new Date().toISOString().split('T')[0],
    startTime: '10:00',
    endTime: '11:00',
    attendees: [teamMembers[0].id, teamMembers[1].id],
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    notes: 'Discuss the initial brand direction and moodboard.',
    recordingLink: '',
    actionItems: ['Prepare presentation deck']
  },
  {
    id: 'm-2',
    title: 'Design Sync',
    type: 'Internal project meeting',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    startTime: '14:30',
    endTime: '15:30',
    attendees: [teamMembers[0].id, teamMembers[2].id, teamMembers[3].id],
    meetingLink: 'https://zoom.us/j/123456789',
    notes: 'Review the latest UI mockups.',
    recordingLink: '',
    actionItems: []
  }
];

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [meetings, setMeetings] = useLocalStorage<Meeting[]>('veda-meetings', MOCK_MEETINGS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  // Modal State Form
  const [newMeeting, setNewMeeting] = useState<Partial<Meeting>>({
    title: '',
    type: 'Internal project meeting',
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '10:00',
    attendees: [],
    meetingLink: '',
    notes: '',
    recordingLink: '',
    actionItems: []
  });

  const getDaysArray = () => {
    if (viewMode === 'month') {
      const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });
      const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 });
      return eachDayOfInterval({ start, end });
    } else {
      const start = startOfWeek(currentDate, { weekStartsOn: 1 });
      const end = endOfWeek(currentDate, { weekStartsOn: 1 });
      return eachDayOfInterval({ start, end });
    }
  };

  const days = getDaysArray();

  const getTypeStyles = (type: MeetingType) => {
    switch (type) {
      case 'Consultation meeting': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Internal project meeting': return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Client review meeting': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Expert meeting': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Payment follow-up': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleNext = () => {
    if (viewMode === 'month') setCurrentDate(addMonths(currentDate, 1));
    else setCurrentDate(addWeeks(currentDate, 1));
  };

  const handlePrev = () => {
    if (viewMode === 'month') setCurrentDate(subMonths(currentDate, 1));
    else setCurrentDate(subWeeks(currentDate, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMeeting.title) {
      const meetingToSave = {
        ...newMeeting,
        id: newMeeting.id || `m-${Date.now()}`
      } as Meeting;
      
      if (newMeeting.id) {
        setMeetings(prev => prev.map(m => m.id === meetingToSave.id ? meetingToSave : m));
      } else {
        setMeetings(prev => [...prev, meetingToSave]);
      }
      setIsModalOpen(false);
    }
  };

  const handleDelete = () => {
    if (newMeeting.id && confirm('Are you sure you want to delete this meeting?')) {
      setMeetings(prev => prev.filter(m => m.id !== newMeeting.id));
      setIsModalOpen(false);
    }
  };

  const openNewModal = () => {
    setNewMeeting({
      title: '', type: 'Internal project meeting', date: format(currentDate, 'yyyy-MM-dd'), startTime: '10:00', endTime: '11:00', attendees: [], meetingLink: '', notes: '', recordingLink: '', actionItems: []
    });
    setIsModalOpen(true);
  };

  return (
    <div className="h-full flex flex-col space-y-6 relative">
      {/* Header */}
      <div className="bg-white/60 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm p-4 sm:p-5 shrink-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <h2 className="text-[20px] font-bold text-slate-800 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-[#913BFF]" />
              {viewMode === 'month' ? format(currentDate, 'MMMM yyyy') : `${format(days[0], 'MMM d')} - ${format(days[days.length-1], 'MMM d, yyyy')}`}
            </h2>
            <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-slate-100 shadow-sm">
              <button onClick={handlePrev} className="p-1 hover:bg-[#913BFF]/10 hover:text-[#913BFF] rounded-md transition-colors text-slate-500"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={handleToday} className="px-3 py-1 text-[12px] font-bold text-slate-600 hover:text-[#913BFF] transition-colors uppercase tracking-wide">Today</button>
              <button onClick={handleNext} className="p-1 hover:bg-[#913BFF]/10 hover:text-[#913BFF] rounded-md transition-colors text-slate-500"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white rounded-xl shadow-sm border border-slate-100 p-1">
              <button onClick={() => setViewMode('month')} className={cn("px-4 py-1.5 rounded-lg text-[13px] font-bold transition-all", viewMode === 'month' ? "bg-[#913BFF]/10 text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}>Month</button>
              <button onClick={() => setViewMode('week')} className={cn("px-4 py-1.5 rounded-lg text-[13px] font-bold transition-all", viewMode === 'week' ? "bg-[#913BFF]/10 text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}>Week</button>
            </div>
            <button onClick={openNewModal} className="flex items-center gap-2 px-4 py-2.5 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm">
              <Plus className="w-4 h-4" /> New Meeting
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-hidden flex flex-col bg-white/70 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm relative">
        <div className="flex-1 overflow-x-auto hidden-scrollbar flex flex-col">
          <div className="min-w-[800px] flex-1 flex flex-col">
            {/* Days Header */}
            <div className="grid grid-cols-7 border-b border-white/50 bg-white/40">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div key={day} className="p-3 text-left text-[11px] font-bold text-slate-500 uppercase tracking-widest border-r border-white/50 last:border-0">{day}</div>
              ))}
            </div>
            
            {/* Days Grid */}
            <div className={cn("flex-1 grid grid-cols-7", viewMode === 'month' ? "grid-rows-auto" : "grid-rows-1")}>
              {days.map((day, i) => {
                const dayMeetings = meetings.filter(m => m.date === format(day, 'yyyy-MM-dd')).sort((a,b) => a.startTime.localeCompare(b.startTime));
                return (
                  <div 
                    key={i} 
                    className={cn(
                      "p-2 sm:p-3 border-r border-b border-white/50 flex flex-col gap-1 transition-colors relative min-h-[120px] sm:min-h-[140px]",
                      !isSameMonth(day, currentDate) && viewMode === 'month' ? "opacity-40" : "bg-white/20",
                      isToday(day) ? "bg-[#913BFF]/5" : "hover:bg-white/40"
                    )}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className={cn(
                        "text-[14px] font-medium w-7 h-7 flex items-center justify-center rounded-full",
                        isToday(day) ? "bg-[#913BFF] text-white shadow-md font-bold" : "text-slate-700"
                      )}>
                        {format(day, 'd')}
                      </span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto hidden-scrollbar space-y-1.5 pb-1">
                      {dayMeetings.map(meeting => (
                        <button 
                          key={meeting.id}
                          onClick={() => { setSelectedMeeting(meeting); setNewMeeting(meeting); setIsModalOpen(true); }}
                          className={cn(
                            "w-full text-left px-2 py-1.5 rounded-lg border text-[11px] transition-all hover:shadow-sm truncate",
                            getTypeStyles(meeting.type)
                          )}
                        >
                          <div className="font-bold truncate">{meeting.title}</div>
                          <div className="text-[10px] opacity-80 mt-0.5">{meeting.startTime}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative">
            <div className="flex shrink-0 items-center justify-between px-6 py-5 border-b border-slate-100 bg-white/80 backdrop-blur-md z-10">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">{newMeeting.id ? 'Edit Meeting' : 'New Meeting'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    value={newMeeting.title}
                    onChange={e => setNewMeeting({...newMeeting, title: e.target.value})}
                    placeholder="Meeting Title"
                    required
                    className="w-full text-lg font-bold px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20" 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Meeting Type</label>
                    <select 
                      value={newMeeting.type}
                      onChange={e => setNewMeeting({...newMeeting, type: e.target.value as MeetingType})}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                    >
                      <option value="Consultation meeting">Consultation meeting</option>
                      <option value="Internal project meeting">Internal project meeting</option>
                      <option value="Client review meeting">Client review meeting</option>
                      <option value="Expert meeting">Expert meeting</option>
                      <option value="Payment follow-up">Payment follow-up</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Date</label>
                    <input 
                      type="date"
                      value={newMeeting.date}
                      onChange={e => setNewMeeting({...newMeeting, date: e.target.value})}
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Start Time</label>
                    <input 
                      type="time"
                      value={newMeeting.startTime}
                      onChange={e => setNewMeeting({...newMeeting, startTime: e.target.value})}
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">End Time</label>
                    <input 
                      type="time"
                      value={newMeeting.endTime}
                      onChange={e => setNewMeeting({...newMeeting, endTime: e.target.value})}
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Meeting Link</label>
                    <div className="relative">
                      <Link className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="url"
                        value={newMeeting.meetingLink}
                        onChange={e => setNewMeeting({...newMeeting, meetingLink: e.target.value})}
                        placeholder="https://meet.google.com/..."
                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Recording Link</label>
                    <div className="relative">
                      <Video className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="url"
                        value={newMeeting.recordingLink}
                        onChange={e => setNewMeeting({...newMeeting, recordingLink: e.target.value})}
                        placeholder="Paste unlisted video link..."
                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Attendees</label>
                  <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap gap-2">
                    {teamMembers.map(member => {
                       const isSelected = newMeeting.attendees?.includes(member.id);
                       return (
                         <button 
                           type="button"
                           key={member.id}
                           onClick={() => {
                             const current = newMeeting.attendees || [];
                             setNewMeeting({...newMeeting, attendees: isSelected ? current.filter(id => id !== member.id) : [...current, member.id]});
                           }}
                           className={cn("px-3 py-1.5 text-[12px] font-medium rounded-lg border transition-colors flex items-center gap-2", isSelected ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-slate-50 border-slate-100 text-slate-600")}
                         >
                           <img src={member.avatar} alt="" className="w-4 h-4 rounded-full"/>
                           {member.name}
                         </button>
                       )
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1.5"><AlignLeft className="w-3.5 h-3.5"/> Notes</label>
                  <textarea 
                    rows={4}
                    value={newMeeting.notes}
                    onChange={e => setNewMeeting({...newMeeting, notes: e.target.value})}
                    placeholder="Agenda, discussion points..."
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 resize-none focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1.5"><CheckSquare className="w-3.5 h-3.5"/> Action Items (Comma separated)</label>
                  <textarea 
                    rows={2}
                    value={newMeeting.actionItems?.join(', ')}
                    onChange={e => setNewMeeting({...newMeeting, actionItems: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                    placeholder="Follow up with client, send invoice..."
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-800 resize-none focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20"
                  />
                </div>

              </form>
            </div>

            <div className="p-4 sm:p-5 border-t border-slate-100 bg-white shadow-sm shrink-0 flex justify-between gap-3 z-10">
               <button 
                 type="button" 
                 onClick={handleDelete}
                 className="px-6 py-2.5 font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-[13px] transition-colors flex items-center justify-center gap-2"
               >
                 <Trash2 className="w-4 h-4"/> Delete
               </button>
               <div className="flex gap-3">
                 <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[13px] transition-colors">
                   Cancel
                 </button>
                 <button onClick={handleSave} className="px-6 py-2.5 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md">
                   Save Meeting
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

