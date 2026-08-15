import React, { useState, useRef, useEffect } from 'react';
import { Send, Search, Paperclip, Smile, MoreVertical, FileText, Phone, Video, Play, Mic, Check, CheckCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { teamMembers } from '../data/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';

type ChatType = 'Team' | 'Project' | 'Client';

interface ChatPreview {
  id: string;
  type: ChatType;
  title: string;
  subtitle: string;
  avatar: string;
  lastMessage: string;
  date: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
  isCustom?: 'voice' | 'file' | 'typing';
  fileName?: string;
  fileSize?: string;
  voiceDuration?: string;
}

const MOCK_CHATS: ChatPreview[] = [
  {
    id: 'c-1',
    type: 'Client',
    title: 'Sarah Jenkins',
    subtitle: 'La’ora Skincare',
    avatar: teamMembers[1].avatar,
    lastMessage: 'Awesome! See you later.',
    date: '10:30 AM',
    unread: 2,
    online: true,
  },
  {
    id: 'c-2',
    type: 'Team',
    title: 'Design Team',
    subtitle: 'Internal',
    avatar: teamMembers[2].avatar,
    lastMessage: 'I saw in this culture optimised...',
    date: '03 Mar',
    unread: 1,
    online: false,
  },
  {
    id: 'c-3',
    type: 'Project',
    title: 'Aromus Rebrand',
    subtitle: 'Project Chat',
    avatar: teamMembers[3].avatar,
    lastMessage: 'Timeline looks good.',
    date: '02 Mar',
    unread: 0,
    online: true,
  },
  {
    id: 'c-4',
    type: 'Client',
    title: 'Priya Patel',
    subtitle: 'Ayurveda Shots',
    avatar: teamMembers[4].avatar,
    lastMessage: 'Can we schedule a call?',
    date: '28 Feb',
    unread: 0,
    online: false,
  }
];

const INITIAL_MESSAGES: Message[] = [
  { id: 'm-1', chatId: 'c-1', senderId: 'c-1', text: 'Hi, I reviewed the latest packaging designs!', timestamp: '09:00 AM' },
  { id: 'm-2', chatId: 'c-1', senderId: 'me', text: 'Great! Do you have any feedback?', timestamp: '09:05 AM' },
  { id: 'm-3', chatId: 'c-1', senderId: 'c-1', text: 'Yes, I made a quick voice note.', timestamp: '10:00 AM' },
  { id: 'm-4', chatId: 'c-1', senderId: 'c-1', text: '', timestamp: '10:02 AM', isCustom: 'voice', voiceDuration: '0:45' },
  { id: 'm-5', chatId: 'c-1', senderId: 'me', text: 'Thanks. I also uploaded the revised brand guidelines.', timestamp: '10:15 AM' },
  { id: 'm-6', chatId: 'c-1', senderId: 'me', text: '', timestamp: '10:16 AM', isCustom: 'file', fileName: 'Brand_Guidelines_v2.pdf', fileSize: '2.4 MB' },
  { id: 'm-7', chatId: 'c-1', senderId: 'c-1', text: 'Awesome! See you later.', timestamp: '10:30 AM' },
];

export default function ChatView() {
  const [chats] = useState<ChatPreview[]>(MOCK_CHATS);
  const [activeChatId, setActiveChatId] = useState('c-1');
  const [messages, setMessages] = useLocalStorage<Message[]>('veda-messages', INITIAL_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatTypeFilter, setChatFilter] = useState<'All'|ChatType>('All');
  const [isCalling, setIsCalling] = useState(false);
  const [callType, setCallType] = useState<'audio' | 'video'>('audio');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);  
  const activeChat = activeChatId ? chats.find(c => c.id === activeChatId) : null;

  const endCall = () => {
    setIsCalling(false);
    
    if (activeChat) {
      const newMsg: Message = {
        id: `m-${Date.now()}`,
        chatId: activeChat.id,
        senderId: 'me',
        text: `Logged in CRM: Jitsi Meeting ended. Room: launchveda-client-${activeChat.id}`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      setMessages(prev => [...prev, newMsg]);
    }
  };
  const activeMessages = activeChatId ? messages.filter(m => m.chatId === activeChatId) : [];
  const filteredChats = chats.filter(c => chatTypeFilter === 'All' || c.type === chatTypeFilter);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, activeChatId]);

  const handleSend = () => {
    if (!newMessage.trim() || !activeChat) return;

    const newMsg: Message = {
      id: `m-${Date.now()}`,
      chatId: activeChat.id,
      senderId: 'me',
      text: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setNewMessage('');

    // Simulate real reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: `m-${Date.now()+1}`,
        chatId: activeChat.id,
        senderId: activeChat.id,
        text: 'Received loud and clear! We will look into it and get back to you shortly.',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      }]);
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-0 lg:gap-6 relative">
      
      {/* Chat List Filter & Sidebar */}
      <div className={cn("w-full lg:w-[350px] flex-col bg-white/60 sm:bg-white/60 backdrop-blur-md lg:rounded-[1.5rem] lg:border lg:border-white shadow-sm shrink-0 h-full overflow-hidden absolute lg:relative inset-0 z-10 lg:z-auto bg-white", activeChatId ? "hidden lg:flex" : "flex")}>
        <div className="p-4 lg:p-5 border-b border-slate-100 lg:border-white/50 shrink-0">
          <h2 className="text-[20px] font-bold text-slate-800 mb-4 tracking-tight">Messages</h2>
          <div className="relative mb-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-800 transition-shadow placeholder:text-slate-400 shadow-sm"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto hidden-scrollbar pb-1">
            {['All', 'Client', 'Project', 'Team'].map((filter) => (
              <button 
                key={filter}
                onClick={() => setChatFilter(filter as any)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors",
                  chatTypeFilter === filter ? "bg-[#913BFF] text-white" : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto hidden-scrollbar p-3 space-y-2">
          {filteredChats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={cn(
                "w-full flex flex-col p-4 rounded-2xl transition-all border text-left",
                activeChatId === chat.id
                  ? "bg-white border-[#913BFF]/20 shadow-sm ring-1 ring-[#913BFF]/10 text-slate-800 hidden lg:flex" 
                  : "bg-transparent border-transparent hover:bg-white/50 text-slate-600"
              )}
            >
              <div className="flex gap-3 items-start w-full">
                <div className="relative shrink-0 mt-0.5">
                  <img src={chat.avatar} alt={chat.title} className="w-11 h-11 rounded-full border-2 border-white shadow-sm object-cover" />
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full shadow-sm"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className={cn("text-[14px] font-bold truncate", activeChatId === chat.id ? "text-slate-800" : "text-slate-700")}>{chat.title}</h4>
                    <span className={cn("text-[11px] font-medium whitespace-nowrap ml-2", activeChatId === chat.id ? "text-[#913BFF]" : "text-slate-400")}>{chat.date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className={cn("text-[12px] truncate pr-2 font-medium", chat.unread > 0 ? "text-slate-800 font-bold" : "text-slate-500")}>
                      {chat.lastMessage}
                    </p>
                    {chat.unread > 0 && (
                      <span className="bg-[#913BFF] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Conversation Area */}
      <div className={cn("flex-1 flex-col sm:bg-white/70 sm:backdrop-blur-md lg:rounded-[1.5rem] lg:border border-white shadow-sm overflow-hidden h-full sm:min-h-[50vh] relative fixed lg:relative inset-0 z-50 lg:z-auto bg-slate-50 lg:bg-transparent", activeChatId ? "flex" : "hidden lg:flex")}>
        {activeChat ? (
          <>
            {/* Header */}
            <div className="h-[72px] lg:h-[80px] bg-white lg:bg-white/80 backdrop-blur-md border-b border-slate-200/60 lg:border-white/50 flex items-center justify-between px-4 lg:px-6 shrink-0 z-10 absolute top-0 left-0 right-0">
              <div className="flex items-center gap-3 lg:gap-4">
                <button 
                  className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-800"
                  onClick={() => setActiveChatId('')}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </button>
                <div className="relative hidden sm:block">
                  <img src={activeChat.avatar} alt={activeChat.title} className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  {activeChat.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full"></span>}
                </div>
                <div>
                  <h3 className="text-[15px] lg:text-[16px] font-bold text-slate-800 leading-tight flex items-center gap-2">
                    {activeChat.title}
                    <span className="bg-[#913BFF]/10 text-[#913BFF] px-2 py-0.5 rounded text-[9px] lg:text-[10px] uppercase font-bold tracking-wider hidden sm:inline-block">{activeChat.type}</span>
                  </h3>
                  <p className="text-[11px] lg:text-[12px] text-slate-500 font-medium">{activeChat.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 text-slate-400">
                <button onClick={() => { setCallType('audio'); setIsCalling(true); }} className="p-1.5 sm:p-2 hover:text-[#913BFF] transition-colors hover:bg-[#913BFF]/5 rounded-lg"><Phone className="w-4 h-4 sm:w-5 sm:h-5" /></button>
                <button onClick={() => { setCallType('video'); setIsCalling(true); }} className="p-1.5 sm:p-2 hover:text-[#913BFF] transition-colors hover:bg-[#913BFF]/5 rounded-lg"><Video className="w-4 h-4 sm:w-5 sm:h-5" /></button>
                <button className="p-1.5 sm:p-2 hover:text-[#913BFF] transition-colors hover:bg-[#913BFF]/5 rounded-lg"><MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" /></button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto hidden-scrollbar px-4 lg:px-6 pt-[90px] lg:pt-[100px] pb-[90px] lg:pb-6 space-y-6">
              <div className="text-center">
                <span className="inline-block bg-white border border-slate-100 text-slate-400 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Today
                </span>
              </div>

              {activeMessages.map((msg) => {
                const isMe = msg.senderId === 'me';
                
                return (
                  <div key={msg.id} className={cn("flex flex-col gap-1 w-full", isMe ? "items-end" : "items-start")}>
                    {msg.isCustom === 'voice' ? (
                      <div className={cn("flex items-center gap-3 p-3 lg:p-4 rounded-[1.5rem] max-w-[85%] sm:max-w-[320px] shadow-sm", isMe ? "bg-[#913BFF] text-white rounded-tr-sm" : "bg-white border border-slate-100 text-slate-700 rounded-tl-sm")}>
                        <button className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm", isMe ? "bg-white text-[#913BFF]" : "bg-[#913BFF]/10 text-[#913BFF]")}>
                          <Play className="w-4 h-4 ml-0.5" />
                        </button>
                        <div className="flex-1">
                          <div className={cn("h-1.5 w-full rounded-full overflow-hidden flex items-center gap-0.5 opacity-80", isMe ? "bg-white/20" : "bg-slate-100")}>
                             {/* Faux Waveform */}
                             {[40, 70, 40, 100, 60, 30, 80, 50, 90, 40, 70, 20].map((h, i) => (
                               <div key={i} className={cn("flex-1 rounded-full", isMe ? "bg-white" : "bg-[#913BFF]")} style={{ height: `${h}%` }} />
                             ))}
                          </div>
                          <p className={cn("text-[11px] font-bold mt-1.5", isMe ? "text-white/80" : "text-slate-500")}>{msg.voiceDuration}</p>
                        </div>
                      </div>
                    ) : msg.isCustom === 'file' ? (
                      <div className={cn("flex items-center gap-3 p-4 rounded-[1.5rem] max-w-[85%] sm:max-w-[320px] shadow-sm", isMe ? "bg-[#913BFF] text-white rounded-tr-sm" : "bg-white border border-slate-100 text-slate-700 rounded-tl-sm")}>
                         <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", isMe ? "bg-white/20" : "bg-blue-50 text-blue-600")}>
                           <FileText className="w-5 h-5" />
                         </div>
                         <div>
                           <p className="text-[13px] font-bold leading-tight">{msg.fileName}</p>
                           <p className={cn("text-[11px]", isMe ? "text-white/70" : "text-slate-500")}>{msg.fileSize} • PDF Document</p>
                         </div>
                      </div>
                    ) : (
                      <div className={cn("px-5 py-3.5 rounded-[1.5rem] max-w-[85%] shadow-sm text-[14px]", 
                        isMe ? "bg-[#913BFF] text-white rounded-tr-sm" : "bg-white border border-slate-100 text-slate-700 rounded-tl-sm font-medium"
                      )}>
                        {msg.text}
                      </div>
                    )}
                    
                    <div className={cn("flex items-center gap-1 text-[11px] font-medium text-slate-400 mx-2 mt-0.5", isMe ? "justify-end" : "justify-start")}>
                      {msg.timestamp}
                      {isMe && <CheckCheck className="w-3.5 h-3.5 text-blue-500 ml-0.5" />}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-white border border-slate-100 rounded-[1.5rem] rounded-tl-sm px-5 py-4 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 sm:p-5 bg-white/60 border-t border-slate-200/60 lg:border-white/50 backdrop-blur-md shrink-0 pb-safe pb-6 lg:pb-5">
              <div className="flex items-end gap-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-2 relative focus-within:ring-2 focus-within:ring-[#913BFF]/20 focus-within:border-[#913BFF]/20 transition-all">
                <button className="p-2.5 text-slate-400 hover:text-[#913BFF] transition-colors shrink-0 mb-0.5">
                  <Smile className="w-5 h-5" />
                </button>
                <textarea 
                  rows={1}
                  placeholder="Message..." 
                  value={newMessage}
                  onChange={(e) => {
                    setNewMessage(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  className="flex-1 max-h-[120px] bg-transparent text-[14px] py-3 focus:outline-none placeholder:text-slate-400 text-slate-800 resize-none hidden-scrollbar"
                />
                <button className="p-2.5 text-slate-400 hover:text-[#913BFF] transition-colors shrink-0 mb-0.5">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="p-2.5 text-slate-400 hover:text-[#913BFF] transition-colors shrink-0 mb-0.5">
                  <Mic className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleSend}
                  disabled={!newMessage.trim()}
                  className="w-10 h-10 rounded-xl bg-[#913BFF] disabled:bg-slate-200 disabled:text-slate-400 flex items-center justify-center text-white shadow-sm hover:scale-105 transition-all shrink-0 mb-0.5 ml-1"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white/30 text-slate-500">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm text-slate-300">
              <Send className="w-8 h-8 ml-1" />
            </div>
            <h3 className="text-[18px] font-bold text-slate-700 mb-2">No Chat Selected</h3>
            <p className="text-[14px]">Choose a conversation from the list to start messaging.</p>
          </div>
        )}
      </div>

      {/* Calling Overlay with Jitsi */}
      {isCalling && activeChat && (
        <div className="fixed inset-0 z-[100] bg-slate-900 flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-white/10 text-white shrink-0">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src={activeChat.avatar} className="w-12 h-12 rounded-full border-2 border-white/20 object-cover" alt="Avatar" />
                <div className="absolute inset-0 rounded-full ring-2 ring-[#913BFF]/50 animate-pulse"></div>
              </div>
              <div>
                <h2 className="text-lg font-bold">{activeChat.title}</h2>
                <p className="text-xs text-[#913BFF] font-medium tracking-wide">
                  Jitsi Room: launchveda-client-{activeChat.id}
                </p>
              </div>
            </div>
            <button 
              onClick={endCall}
              className="px-5 py-2.5 bg-red-500 hover:bg-red-600 rounded-xl text-sm font-bold shadow-md transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 rotate-[135deg]" />
              End Meeting & Log to CRM
            </button>
          </div>
          <div className="flex-1 bg-black">
            <iframe
              allow="camera; microphone; display-capture; autoplay; clipboard-write"
              src={`https://meet.jit.si/launchveda-client-${activeChat.id}#config.prejoinPageEnabled=false&config.startWithVideoMuted=${callType === 'audio' ? 'true' : 'false'}`}
              style={{ width: '100%', height: '100%', border: 0 }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

