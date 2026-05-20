"use client";

import { Activity, DollarSign, Settings, RotateCcw, TrendingUp } from 'lucide-react';
import OccupancyWidget from '@/components/dashboard/OccupancyWidget';
import AttendanceList from '@/components/dashboard/AttendanceList';
import ActivityManager from '@/components/dashboard/ActivityManager';
import BabyManager from '@/components/dashboard/BabyManager';
import DocumentManager from '@/components/dashboard/DocumentManager';
import EmployeeList from '@/components/dashboard/EmployeeList';
import WeeklySchedule from '@/components/dashboard/WeeklySchedule';
import MessageCenter from '@/components/dashboard/MessageCenter';
import ConflictAssistant from '@/components/dashboard/ConflictAssistant';
import { useApp } from '@/lib/context';
import { toast } from 'sonner';

export default function AdminDashboard() {
    const { resetDemo } = useApp();

    const handleReset = () => {
        if (confirm("Réinitialiser toutes les données de la démo ?")) {
            resetDemo();
            toast.success("Données réinitialisées !");
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-800">Administration</h1>
                <div className="flex gap-2">
                    <button
                        onClick={handleReset}
                        className="p-2 md:px-4 md:py-2 bg-red-50 border border-red-200 rounded-xl text-red-600 font-medium hover:bg-red-100 flex items-center gap-2"
                    >
                        <RotateCcw size={18} />
                        <span className="hidden md:inline">Reset Démo</span>
                    </button>
                    <button className="p-2 md:px-4 md:py-2 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium hover:bg-gray-50 flex items-center gap-2">
                        <Settings size={18} />
                        <span className="hidden md:inline">Configuration</span>
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
                <div className="lg:col-span-1">
                    <OccupancyWidget />
                </div>
                <div className="lg:col-span-1">
                    {/* Can replace AttendanceList here if we prefer BabyManager to handle it, 
                        for now we keep both for demo purposes or distinct utility */}
                    <AttendanceList />
                </div>
                <div className="lg:col-span-1">
                    <DocumentManager />
                </div>

                {/* Stat Cards */}
                {[
                    { icon: DollarSign, label: "Revenur Est.", value: "12k€", sub: "Mars 2024", color: "bg-green-50 text-green-600" },
                    { icon: Activity, label: "Taux Présence", value: "95%", sub: "Moyenne hebdo", color: "bg-purple-50 text-purple-600" },
                ].map((card, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl ${card.color}`}>
                                <card.icon size={24} />
                            </div>
                            <span className="text-xs font-bold bg-gray-50 px-2 py-1 rounded text-gray-400">{card.sub}</span>
                        </div>
                        <div>
                            <div className="text-gray-500 font-medium text-sm mb-1">{card.label}</div>
                            <div className="text-3xl font-bold text-gray-800">{card.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modules Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* 1. Baby Management */}
                <div className="lg:col-span-1">
                    <BabyManager />
                </div>

                {/* 2. Employee Management & Schedule */}
                <div className="lg:col-span-2 space-y-8">
                    <EmployeeList />
                    <WeeklySchedule />
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mt-8">
                {/* 3. Helper Widgets */}
                <div className="space-y-8">
                    <ConflictAssistant />
                    <MessageCenter />
                </div>

                {/* 4. Activity Manager */}
                <div className="lg:col-span-2">
                    <ActivityManager />
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Chart Area (Placeholder) */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[400px]">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <TrendingUp className="text-teal-500" />
                            Activité de la structure
                        </h2>
                        <select className="bg-gray-50 border-none rounded-lg text-sm font-medium text-gray-600 p-2 outline-none">
                            <option>Cette Semaine</option>
                            <option>Ce Mois</option>
                            <option>Cette Année</option>
                        </select>
                    </div>

                    <div className="w-full h-64 bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex items-center justify-center text-gray-400 font-medium">
                        Graphique d&apos;activité (Chart.js ou Recharts)
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-8">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-800">1,240</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Heures Garde</div>
                        </div>
                        <div className="text-center border-l border-gray-100">
                            <div className="text-2xl font-bold text-gray-800">850</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Repas Servis</div>
                        </div>
                        <div className="text-center border-l border-gray-100">
                            <div className="text-2xl font-bold text-gray-800">125</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Changes Bio</div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar: Recent Alerts/Logs */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Alertes & Logs</h2>
                    <div className="space-y-4">
                        {[
                            { type: "alert", msg: "Stock couches faible", time: "10:30", color: "red" },
                            { type: "info", msg: "Arrivée Inspection", time: "09:00", color: "blue" },
                            { type: "success", msg: "Maintenance OK", time: "Hier", color: "green" },
                        ].map((log, idx) => (
                            <div key={idx} className="flex gap-4 items-start p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                                <div className={`w-2 h-2 mt-2 rounded-full bg-${log.color}-400 shrink-0`} />
                                <div>
                                    <div className="text-gray-800 font-medium text-sm leading-tight">{log.msg}</div>
                                    <div className="text-gray-400 text-xs mt-1">{log.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-colors text-sm">
                        Voir tout l&apos;historique
                    </button>
                </div>
            </div>
        </div>
    );
}
