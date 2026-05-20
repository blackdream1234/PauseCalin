"use client";

import { Baby, CalendarDays, FileText, Image as ImageIcon, Phone, Download } from 'lucide-react';
import DailyTimeline from '@/components/dashboard/DailyTimeline';
import ParentDocumentList from '@/components/dashboard/ParentDocumentList';
import ParentActivityFeed from '@/components/dashboard/ParentActivityFeed';
import CommunicationFeed from '@/components/dashboard/CommunicationFeed';
import { useApp } from '@/lib/context';
// Avenir Primitives
import { GlassCard } from '@/components/ui/avenir/GlassCard';
import { SoftButton } from '@/components/ui/avenir/SoftButton';
import { MotionPage } from '@/components/ui/avenir/MotionPage';
import { StaggerContainer, staggerItem } from '@/components/ui/avenir/StaggerContainer';
import { motion } from 'framer-motion';

export default function ParentDashboard() {
    const { state } = useApp();

    // Simulate logged-in parent for Child "1" (Léo Dupont)
    const childId = '1';
    const child = state.children.find(c => c.id === childId);

    if (!child) return <div className="p-10 text-center text-slate-400">Chargement...</div>;

    return (
        <MotionPage className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 pb-20">

            {/* 1. Global Announcements */}
            <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                <CommunicationFeed role="parents" />
            </div>

            <StaggerContainer className="space-y-8">

                {/* Welcome & Child Profile Hero - "Storybook Style" */}
                <motion.div variants={staggerItem}>
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-300 via-teal-400 to-emerald-400 p-8 md:p-10 shadow-xl shadow-teal-200/50 text-white">
                        {/* Soft Decor */}
                        <div className="absolute top-0 right-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <GlassCard intensity="low" noPadding className="w-28 h-28 rounded-full border-4 border-white/40 flex-shrink-0 overflow-hidden flex items-center justify-center bg-white/20">
                                <div className="text-white text-4xl font-extrabold">
                                    {child.firstName.charAt(0)}
                                </div>
                            </GlassCard>

                            <div className="flex-1">
                                <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">
                                    Bonjour, {child.firstName}
                                </h1>
                                <p className="text-teal-50 text-lg font-medium mb-5">Section : {child.group}</p>

                                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                    {child.isPresent ? (
                                        <span className="px-5 py-2 bg-white/25 backdrop-blur-md rounded-full text-sm font-bold border border-white/30 text-white shadow-sm flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-200 animate-pulse"></span>
                                            Présent
                                        </span>
                                    ) : (
                                        <span className="px-5 py-2 bg-slate-800/10 backdrop-blur-md rounded-full text-sm font-bold border border-white/10 text-white shadow-sm flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span>
                                            Absent
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Timeline & Photos */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Daily Timeline */}
                        <motion.div variants={staggerItem}>
                            <GlassCard>
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="p-2.5 bg-teal-50 rounded-2xl text-teal-500">
                                        <Baby size={24} />
                                    </div>
                                    <h3 className="font-bold text-xl text-slate-700">
                                        Journal de Vie
                                    </h3>
                                </div>
                                <DailyTimeline childId={childId} />
                            </GlassCard>
                        </motion.div>

                        <motion.div variants={staggerItem}>
                            <ParentActivityFeed />
                        </motion.div>

                        {/* Photo Gallery Preview */}
                        <motion.div variants={staggerItem}>
                            <GlassCard>
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-rose-50 rounded-2xl text-rose-400">
                                            <ImageIcon size={24} />
                                        </div>
                                        <h3 className="font-bold text-xl text-slate-700">
                                            Photos du Jour
                                        </h3>
                                    </div>
                                    <SoftButton variant="ghost" size="sm">Tout voir</SoftButton>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className="aspect-square rounded-2xl bg-slate-100 relative overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-300"
                                        >
                                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="w-full h-full flex items-center justify-center text-slate-300 bg-slate-50">
                                                <ImageIcon size={24} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    </div>

                    {/* Right Column: Quick Links & Documents */}
                    <motion.div variants={staggerItem} className="space-y-5">
                        <h3 className="font-bold text-slate-400 text-[11px] uppercase tracking-widest ml-2 opacity-80">Raccourcis</h3>

                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                            <SoftButton
                                variant="secondary"
                                className="justify-start h-auto py-4"
                                leftIcon={<div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl"><CalendarDays size={20} /></div>}
                            >
                                <span className="text-slate-600">Planning</span>
                            </SoftButton>

                            <SoftButton
                                variant="secondary"
                                className="justify-start h-auto py-4"
                                leftIcon={<div className="p-2 bg-violet-50 text-violet-500 rounded-xl"><FileText size={20} /></div>}
                            >
                                <span className="text-slate-600">Contrats</span>
                            </SoftButton>

                            <SoftButton
                                variant="secondary"
                                className="justify-start h-auto py-4"
                                leftIcon={<div className="p-2 bg-emerald-50 text-emerald-500 rounded-xl"><Phone size={20} /></div>}
                            >
                                <span className="text-slate-600">Contact</span>
                            </SoftButton>
                        </div>

                        <GlassCard className="border-l-4 border-l-blue-400 mt-6 bg-blue-50/30" intensity="low">
                            <h4 className="font-bold text-slate-700 mb-1">Menu de la semaine</h4>
                            <p className="text-slate-500 text-sm mb-4">Découvrez les repas préparés par le chef.</p>
                            <SoftButton variant="primary" className="w-full bg-blue-500 shadow-blue-200" leftIcon={<Download size={16} />}>
                                Télécharger PDF
                            </SoftButton>
                        </GlassCard>
                    </motion.div>

                    <div className="lg:col-span-3">
                        <ParentDocumentList childId={childId} />
                    </div>
                </div>
            </StaggerContainer>
        </MotionPage>
    );
}
