"use client";

import { useApp } from '@/lib/context';
import { Check, X } from 'lucide-react';

export default function AttendanceList() {
    const { state, togglePresence } = useApp();

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Feuille de Présence</h3>
            <div className="space-y-3">
                {state.children.map(child => (
                    <div key={child.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${child.isPresent ? 'bg-teal-500' : 'bg-gray-300'}`}>
                                {child.firstName.charAt(0)}
                            </div>
                            <div>
                                <div className="font-bold text-gray-800 text-sm">{child.firstName} {child.lastName}</div>
                                <div className="text-xs text-gray-400">{child.group}</div>
                            </div>
                        </div>

                        <button
                            onClick={() => togglePresence(child.id)}
                            className={`p-2 rounded-lg transition-all ${child.isPresent ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-green-50 text-green-500 hover:bg-green-100'}`}
                            title={child.isPresent ? "Marquer absent" : "Marquer présent"}
                        >
                            {child.isPresent ? <X size={18} /> : <Check size={18} />}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
