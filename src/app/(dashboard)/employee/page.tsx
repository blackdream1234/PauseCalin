"use client";

import { useState } from 'react';
import { Calendar, MessageSquare, Baby } from 'lucide-react';
import ActionGrid from '@/components/dashboard/ActionGrid';
import { toast } from 'sonner';
import { useApp } from '@/lib/context';
import CommunicationFeed from '@/components/dashboard/CommunicationFeed';

export default function EmployeeDashboard() {
    const { state } = useApp();
    const [selectedChildId, setSelectedChildId] = useState<string | null>(null);

    // Get logs for the selected child to show in "Planning" (Simulated as "Recent Activity")
    const recentLogs = state.logs
        .filter(l => selectedChildId ? l.childId === selectedChildId : true)
        .slice(0, 5);

    const handleNoteSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Note transmise à l'équipe !");
    };

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">

            {/* Announcements */}
            <CommunicationFeed role="staff" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Bonjour, Sophie 👋</h1>
                    <p className="text-gray-500">Section: <span className="font-semibold text-teal-600">Les Petits Loups</span></p>
                </div>
                {/* Child Selector Overlay (Simplified as horizontal scroll for now) */}
                <div className="w-full md:w-auto">
                    <h3 className="font-bold text-sm text-gray-400 mb-2 uppercase tracking-wider">Sélectionner un enfant</h3>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {state.children.map(child => (
                            <button
                                key={child.id}
                                onClick={() => setSelectedChildId(child.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all shrink-0 ${selectedChildId === child.id
                                    ? 'border-teal-500 bg-teal-50 text-teal-700 font-bold shadow-sm'
                                    : 'border-gray-200 bg-white text-gray-600 hover:border-teal-200'
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold ${selectedChildId === child.id ? 'bg-teal-500' : 'bg-gray-300'}`}>
                                    {child.firstName.charAt(0)}
                                </div>
                                {child.firstName}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Column: Quick Actions & Children */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Quick Actions Panel */}
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-gray-800">
                            <Baby size={20} className="text-teal-500" />
                            {selectedChildId ? `Actions pour ${state.children.find(c => c.id === selectedChildId)?.firstName}` : 'Sélectionnez un enfant'}
                        </h3>
                        <p className="text-gray-400 text-sm mb-6">
                            {selectedChildId ? "Appuyez pour enregistrer." : "Touchez un nom ci-dessus pour commencer."}
                        </p>
                        <ActionGrid selectedChildId={selectedChildId} />
                    </div>

                    {/* Recent Activity List */}
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-gray-800">
                            <Calendar size={20} className="text-teal-500" />
                            Dernières Activités
                        </h3>
                        <div className="space-y-4">
                            {recentLogs.length > 0 ? recentLogs.map((log) => (
                                <div key={log.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border-l-4 border-teal-400">
                                    <div className="w-16 font-mono text-gray-500 text-sm font-bold opacity-70">
                                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="font-bold text-gray-800">{log.label}</div>
                                        <div className="text-xs text-gray-400 capitalize">{log.author}</div>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-8 text-center text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                    Aucune activité récente.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar: Notes & Stats */}
                <div className="space-y-8">
                    {/* Presence Card */}
                    <div className="bg-teal-50 rounded-3xl p-6 border border-teal-100">
                        <h3 className="font-bold text-teal-800 mb-2">Présence</h3>
                        <div className="text-4xl font-bold text-teal-600 mb-1">
                            {state.children.filter(c => c.isPresent).length}
                            <span className="text-xl text-teal-400 font-normal">/{state.children.length}</span>
                        </div>
                        <p className="text-sm text-teal-600/80">Enfants présents.</p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <MessageSquare size={20} className="text-purple-500" />
                            Note d&apos;équipe
                        </h3>
                        <form onSubmit={handleNoteSubmit}>
                            <textarea
                                className="w-full h-32 p-4 rounded-xl border border-gray-200 resize-none focus:ring-2 focus:ring-purple-100 outline-none text-sm bg-gray-50"
                                placeholder="N'oubliez pas de..."
                            ></textarea>
                            <button type="submit" className="w-full mt-4 py-3 bg-purple-500 text-white font-bold rounded-xl shadow-md hover:bg-purple-600 transition-colors">
                                Envoyer
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
