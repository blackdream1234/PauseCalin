"use client";

import { useApp } from '@/lib/context';
import { AlertTriangle, CheckCircle, BrainCircuit } from 'lucide-react';
import { useMemo } from 'react';

export default function ConflictAssistant() {
    const { state } = useApp();

    // Intelligence Logic
    const intelligence = useMemo(() => {
        const warnings: string[] = [];
        const suggestions: string[] = [];

        // 1. Ratio Check (Global Mock)
        const totalChildren = state.children.filter(c => c.isPresent).length;
        const totalStaff = state.employees.filter(e => e.isPresent).length;

        // Rule: 1 staff per 5 children (Strict)
        const requiredStaff = Math.ceil(totalChildren / 5);

        if (totalStaff < requiredStaff) {
            warnings.push(`Sous-effectif critique ! ${totalChildren} enfants présents pour ${totalStaff} employés.`);
            suggestions.push(`Appeler ${requiredStaff - totalStaff} renfort(s) ou un administrateur.`);
        }

        // 2. Unassigned Documents
        const pendingDocs = state.documents.filter(d => d.status === 'pending').length;
        if (pendingDocs > 5) {
            warnings.push(`${pendingDocs} documents en attente de signature.`);
        }

        // 3. Activity Gaps (No activity today?)
        const todayStr = new Date().toISOString().split('T')[0];
        const hasActivity = state.activities.some(a => a.date === todayStr);
        if (!hasActivity) {
            suggestions.push("Aucune activité planifiée aujourd'hui. Créer une session 'Lecture' ?");
        }

        return { warnings, suggestions };
    }, [state.children, state.employees, state.documents, state.activities]);

    if (intelligence.warnings.length === 0 && intelligence.suggestions.length === 0) {
        return (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 border border-emerald-100 flex items-center gap-4 shadow-sm">
                <div className="p-3 bg-white rounded-full text-emerald-500 shadow-sm">
                    <CheckCircle size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-emerald-800">Système Sain</h3>
                    <p className="text-sm text-emerald-600">Aucune anomalie détectée.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-lg border border-red-50 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
            <div className="p-6">
                <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-4">
                    <BrainCircuit className="text-red-500" />
                    Assistant Intelligent
                </h3>

                <div className="space-y-4">
                    {intelligence.warnings.map((w, i) => (
                        <div key={`w-${i}`} className="flex gap-3 bg-red-50 p-3 rounded-xl">
                            <AlertTriangle className="text-red-500 flex-shrink-0" size={20} />
                            <p className="text-sm font-bold text-red-700">{w}</p>
                        </div>
                    ))}

                    {intelligence.suggestions.map((s, i) => (
                        <div key={`s-${i}`} className="flex gap-3 bg-blue-50 p-3 rounded-xl border border-blue-100">
                            <div className="w-5 h-5 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs flex-shrink-0">?</div>
                            <p className="text-sm font-medium text-blue-800">{s}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
