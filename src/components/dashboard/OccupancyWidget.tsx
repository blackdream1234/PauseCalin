"use client";

import { Users, AlertTriangle, CheckCircle } from 'lucide-react';
import { useApp } from '@/lib/context';

export default function OccupancyWidget() {
    const { state } = useApp();

    const staff = 4; // Mock variable for now, or add to context later
    const children = state.children.filter(c => c.isPresent).length;

    const ratio = children / staff; // Children per adult
    const limit = 5; // Theoretical limit per adult in simulation

    const isWarning = ratio > limit;
    // Cap percentage at 100 visually if over capacity
    const percentage = Math.min((children / 25) * 100, 100);

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="font-bold text-gray-800 text-lg">Taux d&apos;Occupation</h3>
                    <p className="text-gray-500 text-sm">Vue en temps réel</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${isWarning ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {isWarning ? <AlertTriangle size={14} /> : <CheckCircle size={14} />}
                    {isWarning ? 'Ratio Critique' : 'Ratio OK'}
                </div>
            </div>

            <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold text-gray-800">{children}</span>
                <span className="text-gray-400 font-medium mb-1">/ 25 Enfants Présents</span>
            </div>

            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-6">
                <div className={`h-full rounded-full transition-all duration-500 ${isWarning ? 'bg-red-400' : 'bg-teal-400'}`} style={{ width: `${percentage}%` }}></div>
            </div>

            <div className="flex items-center justify-between text-sm bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                    <Users size={16} className="text-gray-400" />
                    <span className="text-gray-600">Personnel présent:</span>
                </div>
                <span className="font-bold text-gray-800">{staff} Adultes</span>
            </div>

            {/* Ratio details */}
            <div className="mt-4 text-xs text-center text-gray-400">
                Ratio actuel: 1 adulte pour {ratio.toFixed(1)} enfants
            </div>
        </div>
    );
}
