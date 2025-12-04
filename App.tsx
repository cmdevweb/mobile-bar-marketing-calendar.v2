import React, { useState, useEffect } from 'react';
import { CALENDAR_DATA } from './constants';
import { MonthCard } from './components/MonthCard';
import { MonthDetailModal } from './components/MonthDetailModal';
import { RevenueTracker } from './components/RevenueTracker';
import { MonthData } from './types';
import { Moon, Sun, Search, Calendar as CalendarIcon, Filter, Bell, TrendingUp, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState<MonthData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [filterQuarter, setFilterQuarter] = useState<string>('All');

  // Heatmap State
  const [heatmapLeads, setHeatmapLeads] = useState<number[]>(Array(12).fill(10));
  const [selectedHeatmapMonth, setSelectedHeatmapMonth] = useState<number>(0);

  const baseIntensities = [2,2,4,3,4,5,4,3,4,5,3,5];
  const monthNamesShort = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const heatmapColors = ["#e0efff","#b6d6ff","#8bbcff","#5f9fff","#3b82f6"];

  const getHeatmapColor = (intensity: number) => {
      return heatmapColors[Math.max(0, Math.min(heatmapColors.length - 1, intensity - 1))];
  };

  // Load dark mode preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  const filteredData = CALENDAR_DATA.filter(month => {
    const matchesSearch = 
        month.month.toLowerCase().includes(searchTerm.toLowerCase()) || 
        month.keyEvents.some(e => e.toLowerCase().includes(searchTerm.toLowerCase())) ||
        month.bookingPriority.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesQuarter = filterQuarter === 'All' || month.quarter === filterQuarter;

    return matchesSearch && matchesQuarter;
  });

  // Dashboard Stats Helpers
  const currentMonthIndex = new Date().getMonth();
  const currentMonthName = new Date().toLocaleString('default', { month: 'long' });
  const daysInMonth = new Date(new Date().getFullYear(), currentMonthIndex + 1, 0).getDate();
  const daysLeft = daysInMonth - new Date().getDate();

  return (
    <div className="min-h-screen pb-20 bg-gray-50 dark:bg-black transition-colors duration-300">
      
      {/* Header */}
      <header className="bg-[#79C7FE] dark:bg-zinc-900 border-b border-[#6ab3e6] dark:border-zinc-800 sticky top-0 z-40 shadow-sm/50 backdrop-blur-md bg-opacity-95 dark:bg-opacity-90 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-dark dark:bg-brand-blue rounded-lg flex items-center justify-center text-white shadow-lg">
                    <CalendarIcon className="w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-xl md:text-2xl font-serif font-bold text-gray-900 dark:text-white leading-none">
                        Mobile Bar Marketing Calendar
                    </h1>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center bg-white/50 dark:bg-zinc-800 rounded-full px-4 py-2 border border-transparent focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/20 transition-all">
                    <Search className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search month" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent border-none outline-none text-sm ml-2 w-48 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
                    />
                </div>
                
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200 hidden lg:block">
                        Switch Theme
                    </span>
                    <button 
                        onClick={toggleDarkMode}
                        className="p-2 text-gray-800 dark:text-gray-400 hover:bg-white/30 dark:hover:bg-zinc-800 rounded-full transition-colors"
                        aria-label="Toggle Dark Mode"
                    >
                        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dashboard Snapshot Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in-up">
            
            {/* 1. Countdown Alert */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-800 flex items-center gap-4 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Bell className="w-24 h-24 text-brand-orange" />
                </div>
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-brand-orange rounded-full flex items-center justify-center flex-shrink-0">
                    <Bell className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Current Priority</h3>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                        {daysLeft} days left in {currentMonthName}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Finish your monthly checklist!</p>
                </div>
            </div>

            {/* 2. Revenue & Lead Source Tracker (Replaces Pipeline Snapshot) */}
            <RevenueTracker />

            {/* 3. Booking Heatmap */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-800 relative overflow-hidden">
                <div className="flex items-center gap-2 mb-3">
                    <BarChart3 className="w-4 h-4 text-brand-blue" />
                    <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Activity Heatmap</h3>
                </div>
                
                {/* Controls */}
                <div className="flex flex-col gap-3 mb-3 text-sm">
                    <div className="flex flex-col">
                        <label htmlFor="heatmap-month-select" className="text-gray-500 dark:text-gray-400 text-xs mb-1 font-semibold">Adjust month:</label>
                        <select 
                            id="heatmap-month-select" 
                            value={selectedHeatmapMonth} 
                            onChange={(e) => setSelectedHeatmapMonth(Number(e.target.value))}
                            className="bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded p-1.5 text-xs text-gray-900 dark:text-gray-200"
                        >
                            {monthNamesShort.map((m, i) => (
                                <option key={i} value={i}>{CALENDAR_DATA[i]?.month || m}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex justify-between items-center mb-1">
                            <label htmlFor="heatmap-leads-range" className="text-gray-500 dark:text-gray-400 text-xs font-semibold">Expected leads this month:</label>
                            <span id="heatmap-leads-value" className="text-xs font-bold text-brand-blue">{heatmapLeads[selectedHeatmapMonth]} leads</span>
                        </div>
                        <input 
                            type="range" 
                            id="heatmap-leads-range" 
                            min="0" 
                            max="50" 
                            value={heatmapLeads[selectedHeatmapMonth]}
                            onChange={(e) => {
                                const newVal = Number(e.target.value);
                                const newLeads = [...heatmapLeads];
                                newLeads[selectedHeatmapMonth] = newVal;
                                setHeatmapLeads(newLeads);
                            }}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-brand-blue"
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-4 gap-2 mt-3">
                    {heatmapLeads.map((leads, index) => {
                        const baseScore = baseIntensities[index];
                        const adjustedScore = Math.min(5, Math.max(1, baseScore + Math.floor(leads / 15)));
                        const color = getHeatmapColor(adjustedScore);
                        
                        return (
                            <div 
                                key={index} 
                                className="p-2 rounded-lg text-center cursor-pointer hover:opacity-90 transition-opacity"
                                style={{ backgroundColor: color }}
                                onClick={() => setSelectedHeatmapMonth(index)}
                            >
                                <span className="block text-[10px] font-bold text-slate-900 mb-0.5">{monthNamesShort[index]}</span>
                                <span className="block text-[9px] text-slate-800 opacity-90">{leads} leads</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2025–2026 Action Calendar</h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
                    Turn your ideas into a concrete marketing, outreach, and operations plan. Use this calendar whenever you need direction or fresh momentum.
                </p>
            </div>
            
            <div className="flex items-center gap-2 p-1 bg-gray-200 dark:bg-zinc-800 rounded-lg self-start sm:self-auto overflow-x-auto max-w-full">
                {['All', 'Q1', 'Q2', 'Q3', 'Q4'].map((q) => (
                    <button
                        key={q}
                        onClick={() => setFilterQuarter(q)}
                        className={`
                            px-4 py-1.5 rounded-md text-sm font-bold transition-all whitespace-nowrap
                            ${filterQuarter === q 
                                ? 'bg-white dark:bg-zinc-600 text-brand-dark dark:text-white shadow-sm' 
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-zinc-700'}
                        `}
                    >
                        {q}
                    </button>
                ))}
            </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredData.map((month) => (
                <MonthCard 
                    key={month.id} 
                    data={month} 
                    onClick={() => setSelectedMonth(month)}
                    isExpanded={selectedMonth?.id === month.id}
                />
            ))}
        </div>

        {filteredData.length === 0 && (
            <div className="text-center py-20">
                <Filter className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">No months found</h3>
                <p className="text-gray-500">Try adjusting your search or filter.</p>
            </div>
        )}

      </main>

      {/* Detail Modal */}
      {selectedMonth && (
        <MonthDetailModal 
            data={selectedMonth} 
            onClose={() => setSelectedMonth(null)} 
        />
      )}

    </div>
  );
};

export default App;