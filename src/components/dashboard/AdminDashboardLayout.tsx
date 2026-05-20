"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    Calendar,
    Settings,
    Bell,
    LogOut,
    Baby,
    Menu,
    X,
    MessageSquare,
    AlertTriangle
} from 'lucide-react';

import BabyManager from './BabyManager';
import NotificationCenter from './NotificationCenter';
import MessageCenter from './MessageCenter';
import DailyOps from './DailyOps';
import WeeklySchedule from './WeeklySchedule';
import AbsenceWidget from './AbsenceWidget';
import ConflictAssistant from './ConflictAssistant';

// Avenir Primitives
import { GlassCard } from '@/components/ui/avenir/GlassCard';
import { StaggerContainer } from '@/components/ui/avenir/StaggerContainer';

// Tab Configuration using IDs
type TabId = 'dashboard' | 'children' | 'schedule' | 'employees' | 'communication' | 'settings';

export default function AdminDashboardLayout() {
    const [activeTab, setActiveTab] = useState<TabId>('dashboard');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const menuItems = [
        { id: 'dashboard', label: 'Vue d\'ensemble', icon: LayoutDashboard },
        { id: 'children', label: 'Enfants', icon: Baby },
        { id: 'schedule', label: 'Planning', icon: Calendar },
        { id: 'employees', label: 'Équipe', icon: Users },
        { id: 'communication', label: 'Messages', icon: MessageSquare },
        { id: 'settings', label: 'Paramètres', icon: Settings },
    ];

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-slate-50/50">
            <div className="p-8 pb-6">
                <div className="flex items-center gap-3.5 mb-2">
                    <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm text-violet-400 border border-slate-100">
                        <Baby size={22} strokeWidth={2} />
                    </div>
                    <span className="text-xl font-bold text-slate-700 tracking-tight">
                        Pause Câlin
                    </span>
                </div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest pl-[54px] opacity-80">Administration</p>
            </div>

            <nav className="flex-1 px-4 space-y-1 mt-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => { setActiveTab(item.id as TabId); setIsMobileMenuOpen(false); }}
                        className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl transition-all duration-200 relative group overflow-hidden ${activeTab === item.id
                            ? 'text-violet-600 bg-white shadow-sm border border-slate-100'
                            : 'text-slate-500 hover:bg-white/60 hover:text-slate-700'
                            }`}
                    >
                        <span className="relative z-10 flex items-center gap-3.5 font-medium text-[15px]">
                            <item.icon size={20} strokeWidth={activeTab === item.id ? 2 : 1.5} />
                            {item.label}
                        </span>
                    </button>
                ))}
            </nav>

            <div className="p-5 mt-auto">
                <button className="w-full flex items-center gap-3 px-5 py-3 text-rose-400 hover:bg-rose-50 rounded-2xl transition-colors font-medium text-sm">
                    <LogOut size={18} strokeWidth={2} />
                    Déconnexion
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-[#F8FAFC] font-sans overflow-hidden">
            {/* Desktop Sidebar - "Control Tower" (Quiet) */}
            <aside className="hidden h-full w-72 md:flex flex-col border-r border-slate-100/80 bg-white/40 backdrop-blur-xl relative z-20">
                <SidebarContent />
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 p-4 flex justify-between items-center">
                <span className="font-bold text-lg text-slate-700">Pause Câlin</span>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-500">
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        className="fixed inset-y-0 left-0 w-72 bg-white z-50 shadow-2xl md:hidden"
                    >
                        <SidebarContent />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto relative h-screen">
                {/* Header - Transparent & Calm */}
                <header className="sticky top-0 z-10 px-8 py-6 flex justify-between items-center bg-[#F8FAFC]/90 backdrop-blur-sm">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                            {menuItems.find(i => i.id === activeTab)?.label}
                        </h1>
                        <p className="text-slate-400 text-sm mt-0.5 font-medium">Aperçu en temps réel</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="w-10 h-10 bg-white text-slate-400 hover:text-violet-500 hover:shadow-md rounded-full border border-slate-100 transition-all flex items-center justify-center relative">
                            <Bell size={18} />
                            <span className="absolute top-2.5 right-3 w-1.5 h-1.5 bg-rose-400 rounded-full border border-white"></span>
                        </button>
                    </div>
                </header>

                <div className="px-8 pb-12 pt-2">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.25, ease: "easeOut" }} // Snappy < 300ms
                            className="w-full"
                        >
                            {/* --- DASHBOARD TAB --- */}
                            {activeTab === 'dashboard' && (
                                <StaggerContainer className="space-y-6">
                                    {/* Top Row: Intelligence & Alerts */}
                                    <div className="grid lg:grid-cols-3 gap-6">
                                        <div className="lg:col-span-2">
                                            <ConflictAssistant />
                                        </div>
                                        <div>
                                            <NotificationCenter />
                                        </div>
                                    </div>

                                    {/* Middle Row: Ops & Schedule */}
                                    <div className="grid xl:grid-cols-2 gap-6">
                                        <DailyOps />
                                        <GlassCard>
                                            <h3 className="font-bold text-slate-700 mb-6 flex items-center gap-2.5">
                                                <div className="p-2 bg-amber-50 rounded-xl text-amber-500">
                                                    <AlertTriangle size={18} />
                                                </div>
                                                Absences & Remplacements
                                            </h3>
                                            <AbsenceWidget />
                                        </GlassCard>
                                    </div>
                                </StaggerContainer>
                            )}

                            {/* --- CHILDREN TAB --- */}
                            {activeTab === 'children' && <BabyManager />}

                            {/* --- SCHEDULE TAB --- */}
                            {activeTab === 'schedule' && <WeeklySchedule />}

                            {/* --- COMMUNICATIONS TAB --- */}
                            {activeTab === 'communication' && (
                                <div className="max-w-4xl mx-auto space-y-8">
                                    <MessageCenter />
                                    <div className="bg-gradient-to-br from-violet-400 to-indigo-500 rounded-3xl p-8 text-white shadow-xl shadow-violet-200">
                                        <h3 className="text-white/80 font-medium mb-2 uppercase tracking-wide text-xs">Centre de Messages</h3>
                                        <h2 className="text-2xl font-bold mb-4">Diffusion & Annonces</h2>
                                        <p className="text-indigo-50 max-w-lg mb-8 leading-relaxed">
                                            Envoyez des messages importants, des photos ou des rappels à tous les parents ou employés.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* --- PLACEHOLDERS --- */}
                            {(activeTab === 'employees' || activeTab === 'settings') && (
                                <div className="flex flex-col items-center justify-center h-[50vh] text-slate-300">
                                    <Settings size={48} className="mb-4 opacity-50" />
                                    <h3 className="text-lg font-bold text-slate-500">Module en construction</h3>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
