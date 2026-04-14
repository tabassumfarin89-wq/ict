/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  LayoutDashboard, 
  FileText, 
  PieChart as PieChartIcon, 
  Code, 
  Download, 
  Search, 
  Filter, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  BookOpen,
  ChevronRight,
  TrendingUp,
  Award,
  Printer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXAM_DATA, LATEX_CODE, Question } from './data';
import { cn } from './lib/utils';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analysis' | 'topics' | 'latex'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterImportance, setFilterImportance] = useState<string>('All');

  const topicStats = useMemo(() => {
    const stats: Record<string, number> = {};
    EXAM_DATA.forEach(q => {
      stats[q.topic] = (stats[q.topic] || 0) + 1;
    });
    return Object.entries(stats).map(([name, value]) => ({ name, value }));
  }, []);

  const importanceStats = useMemo(() => {
    const stats: Record<string, number> = { High: 0, Medium: 0, Low: 0 };
    EXAM_DATA.forEach(q => {
      stats[q.importance]++;
    });
    return Object.entries(stats).map(([name, value]) => ({ name, value }));
  }, []);

  const filteredQuestions = useMemo(() => {
    return EXAM_DATA.filter(q => {
      const matchesSearch = q.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           q.topic.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesImportance = filterImportance === 'All' || q.importance === filterImportance;
      return matchesSearch && matchesImportance;
    });
  }, [searchQuery, filterImportance]);

  const topSuggestions = useMemo(() => {
    return [...EXAM_DATA]
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 6);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const copyLatex = () => {
    navigator.clipboard.writeText(LATEX_CODE);
    alert('LaTeX code copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-blue-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50 hidden lg:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              ICT
            </div>
            <h1 className="font-bold text-lg tracking-tight">ExamPro</h1>
          </div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Analyzer & Suggestion</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavItem 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
          />
          <NavItem 
            active={activeTab === 'analysis'} 
            onClick={() => setActiveTab('analysis')} 
            icon={<FileText size={20} />} 
            label="Detailed Analysis" 
          />
          <NavItem 
            active={activeTab === 'topics'} 
            onClick={() => setActiveTab('topics')} 
            icon={<PieChartIcon size={20} />} 
            label="Topic Breakdown" 
          />
          <NavItem 
            active={activeTab === 'latex'} 
            onClick={() => setActiveTab('latex')} 
            icon={<Code size={20} />} 
            label="LaTeX Export" 
          />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handlePrint}
            className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200"
          >
            <Printer size={18} />
            Print Report
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 min-h-screen">
        <header className="sticky top-0 bg-white/80 backdrop-blur-md border-bottom border-gray-200 z-40 px-8 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            {activeTab === 'dashboard' && "Overview"}
            {activeTab === 'analysis' && "Question Bank Analysis"}
            {activeTab === 'topics' && "Topic Distribution"}
            {activeTab === 'latex' && "LaTeX Source Code"}
          </h2>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              <Clock size={14} />
              Updated Apr 2026
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
              <Award size={20} />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard title="Total Questions" value={EXAM_DATA.length} icon={<BookOpen className="text-blue-500" />} trend="+12% from last year" />
                  <StatCard title="High Importance" value={EXAM_DATA.filter(q => q.importance === 'High').length} icon={<AlertCircle className="text-red-500" />} trend="Focus Area" />
                  <StatCard title="Topics Covered" value={topicStats.length} icon={<PieChartIcon className="text-emerald-500" />} trend="Comprehensive" />
                  <StatCard title="Avg. Frequency" value="2.4x" icon={<TrendingUp className="text-amber-500" />} trend="Recurring Pattern" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Chart */}
                  <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                      <TrendingUp size={20} className="text-blue-600" />
                      Topic Weightage
                    </h3>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topicStats}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            cursor={{ fill: '#F8FAFC' }}
                          />
                          <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Top Suggestions */}
                  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                      <Award size={20} className="text-amber-500" />
                      Top Suggestions
                    </h3>
                    <div className="space-y-4">
                      {topSuggestions.map((q, i) => (
                        <div key={i} className="flex gap-4 group cursor-pointer">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">
                            {q.frequency}x
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors">
                              {q.text}
                            </p>
                            <p className="text-[10px] text-gray-400 uppercase font-bold mt-1 tracking-wider">{q.topic}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'analysis' && (
              <motion.div 
                key="analysis"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-gray-200">
                  <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search questions or topics..."
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter size={18} className="text-gray-400" />
                    <select 
                      className="bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer"
                      value={filterImportance}
                      onChange={(e) => setFilterImportance(e.target.value)}
                    >
                      <option value="All">All Importance</option>
                      <option value="High">High Importance</option>
                      <option value="Medium">Medium Importance</option>
                      <option value="Low">Low Importance</option>
                    </select>
                  </div>
                </div>

                {/* Question List */}
                <div className="space-y-4">
                  {filteredQuestions.map((q, i) => (
                    <QuestionCard key={`${q.topic}-${i}`} question={q} />
                  ))}
                  {filteredQuestions.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search size={24} className="text-gray-300" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">No questions found</h3>
                      <p className="text-gray-500">Try adjusting your search or filters</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'topics' && (
              <motion.div 
                key="topics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold mb-8">Topic Distribution</h3>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={topicStats}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {topicStats.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                  <h3 className="text-xl font-bold mb-8">Importance Breakdown</h3>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={importanceStats}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          <Cell fill="#ef4444" />
                          <Cell fill="#f59e0b" />
                          <Cell fill="#3b82f6" />
                        </Pie>
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'latex' && (
              <motion.div 
                key="latex"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-gray-900 rounded-3xl p-8 shadow-2xl overflow-hidden relative"
              >
                <div className="absolute top-6 right-8 flex gap-2">
                  <button 
                    onClick={copyLatex}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl transition-colors text-sm font-semibold"
                  >
                    <Download size={16} />
                    Copy Code
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-4 text-gray-500 font-mono text-sm">suggestion.tex</span>
                </div>
                <pre className="text-blue-300 font-mono text-sm overflow-x-auto leading-relaxed max-h-[600px] custom-scrollbar">
                  <code>{LATEX_CODE}</code>
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50">
        <MobileNavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={20} />} />
        <MobileNavItem active={activeTab === 'analysis'} onClick={() => setActiveTab('analysis')} icon={<FileText size={20} />} />
        <MobileNavItem active={activeTab === 'topics'} onClick={() => setActiveTab('topics')} icon={<PieChartIcon size={20} />} />
        <MobileNavItem active={activeTab === 'latex'} onClick={() => setActiveTab('latex')} icon={<Code size={20} />} />
      </div>

      <style>{`
        @media print {
          aside, header, .lg\\:hidden, button { display: none !important; }
          main { padding-left: 0 !important; }
          .p-8 { padding: 0 !important; }
          .bg-[#F8F9FA] { background: white !important; }
          .shadow-sm, .shadow-lg { box-shadow: none !important; }
          .border { border: 1px solid #eee !important; }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2);
        }
      `}</style>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
        active 
          ? "bg-blue-50 text-blue-600 font-bold" 
          : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
      )}
    >
      <span className={cn("transition-transform duration-200", active ? "scale-110" : "group-hover:scale-110")}>
        {icon}
      </span>
      <span className="text-sm">{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />}
    </button>
  );
}

function MobileNavItem({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-3 rounded-2xl transition-all",
        active ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-gray-400"
      )}
    >
      {icon}
    </button>
  );
}

function StatCard({ title, value, icon, trend }: { title: string, value: string | number, icon: React.ReactNode, trend: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-xl bg-gray-50 group-hover:bg-white transition-colors">
          {icon}
        </div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{trend}</span>
      </div>
      <h4 className="text-gray-500 text-sm font-medium mb-1">{title}</h4>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function QuestionCard({ question }: { question: Question, key?: any }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={cn(
        "bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50/50",
        isExpanded ? "ring-2 ring-blue-100" : ""
      )}
    >
      <div 
        className="p-6 cursor-pointer flex items-start gap-4"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className={cn(
          "flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg",
          question.importance === 'High' ? "bg-red-50 text-red-600" : 
          question.importance === 'Medium' ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
        )}>
          {question.frequency}x
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider",
              question.importance === 'High' ? "bg-red-100 text-red-700" : 
              question.importance === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
            )}>
              {question.importance}
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{question.topic}</span>
          </div>
          <p className="text-gray-800 font-medium leading-relaxed">{question.text}</p>
        </div>
        <ChevronRight 
          className={cn("text-gray-300 transition-transform duration-300 mt-1", isExpanded ? "rotate-90" : "")} 
          size={20} 
        />
      </div>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gray-50 border-t border-gray-100"
          >
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Appearance Years</h5>
                <div className="flex flex-wrap gap-2">
                  {question.years.map((year: string) => (
                    <span key={year} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-600">
                      {year}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Marks Distribution</h5>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  {question.marks || "N/A"} Marks
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
