"use client";

import { useApp } from '@/lib/context';
import { Users, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function DailyOps() {
    const { state } = useApp();

    const staffPresent = state.employees.filter(e => e.isPresent).length;
    const childrenPresent = state.children.filter(c => c.isPresent).length;
    const activeAlerts = state.notifications.filter(n => !n.read && n.type === 'alert').length;

    // Ratio Calculation (1 staff : 5 children)
    const requiredStaff = Math.ceil(childrenPresent / 5);
    const isRatioOk = staffPresent >= requiredStaff;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* 1. Staff Presence */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${staffPresent > 0 ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}`}>
                    <Users size={24} />
                </div>
                <div>
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Effectif Présent</h3>
                    <div className="text-2xl font-bold text-gray-900">
                        {staffPresent} <span className="text-gray-400 text-sm font-normal">/ {state.employees.length}</span>
                    </div>
                </div>
            </div>

            {/* 2. Ratio Health */}
            <div className={`p-6 rounded-3xl border shadow-sm flex items-center gap-4 ${isRatioOk ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100 animate-pulse'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-white ${isRatioOk ? 'text-green-600' : 'text-red-600'}`}>
                    {isRatioOk ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
                </div>
                <div>
                    <h3 className={`${isRatioOk ? 'text-green-800' : 'text-red-800'} text-sm font-bold uppercase`}>
                        {isRatioOk ? 'Ratio Sécurisé' : 'RATIO DANGER'}
                    </h3>
                    <div className={`text-sm mt-1 ${isRatioOk ? 'text-green-700' : 'text-red-700'}`}>
                        {childrenPresent} enfants pour {staffPresent} pros.
                        {!isRatioOk && <span className="block font-bold">Manque {requiredStaff - staffPresent} staff!</span>}
                    </div>
                </div>
            </div>

            {/* 3. Alerts */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                    <Clock size={24} />
                </div>
                <div>
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Alertes Actives</h3>
                    <div className="text-2xl font-bold text-gray-900">{activeAlerts}</div>
                </div>
            </div>
        </div>
    );
}
