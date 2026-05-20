"use client";

import { useApp } from '../../lib/context';
import { useState } from 'react';
import { Calendar, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

export default function AbsenceWidget() {
    const { state, addAbsence, deleteAbsence, addNotification, updateEmployee } = useApp();
    const [selectedEmp, setSelectedEmp] = useState('');
    const [reason, setReason] = useState('sick'); // sick, vacation
    const [endDate, setEndDate] = useState('');

    const handleAddAbsence = () => {
        if (!selectedEmp || !endDate) {
            toast.error("Veuillez remplir tous les champs.");
            return;
        }

        const employee = state.employees.find(e => e.id === selectedEmp);
        if (!employee) return;

        // 1. Create Absence Record
        addAbsence({
            employeeId: selectedEmp,
            startDate: new Date().toISOString().split('T')[0], // Today
            endDate: endDate,
            type: reason as 'sick' | 'vacation',
        });

        // 2. Mark Employee as Absent Today (if applicable)
        updateEmployee(selectedEmp, { isPresent: false });

        // 3. Notify System
        addNotification(`ABSENCE: ${employee.name} est marqué(e) absent(e) jusqu'au ${endDate}.`, 'alert');

        toast.success("Absence enregistrée & Planning mis à jour.");
        setSelectedEmp('');
        setEndDate('');
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-full">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Calendar className="text-teal-500" />
                Gestion des Absences de l&apos;Équipe
            </h3>

            {/* Form */}
            <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 mb-6">
                <label className="text-xs font-bold text-orange-800 uppercase mb-2 block">Signalement Rapide</label>
                <div className="space-y-4">
                    <div className="flex gap-4 items-end">
                        <div className="flex-grow space-y-1.5">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wide ml-1">Employé</label>
                            <select
                                className="w-full p-3 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-violet-200 font-medium text-slate-700 hover:bg-white transition-colors"
                                value={selectedEmp}
                                onChange={e => setSelectedEmp(e.target.value)}
                            >
                                <option value="">Sélectionner...</option>
                                {state.employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                            </select>
                        </div>
                        <div className="flex-grow space-y-1.5">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setReason('sick')}
                                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${reason === 'sick' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30' : 'bg-slate-100 text-slate-500 hover:bg-white'}`}
                                >
                                    Maladie
                                </button>
                                <button
                                    onClick={() => setReason('vacation')}
                                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${reason === 'vacation' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'bg-slate-100 text-slate-500 hover:bg-white'}`}
                                >
                                    Congés
                                </button>
                            </div>
                        </div>
                    </div>
                    <input
                        type="date"
                        className="w-full p-3 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-violet-200 font-medium text-slate-700 hover:bg-white transition-colors"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                    <button
                        onClick={handleAddAbsence}
                    >
                        <Plus size={16} /> Enregistrer l&apos;absence
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase">Absences en cours</label>
                {state.absences.length === 0 && <div className="text-sm text-gray-400 italic">Aucune absence en cours.</div>}

                {state.absences.map(abs => {
                    const emp = state.employees.find(e => e.id === abs.employeeId);
                    return (
                        <div key={abs.id} className="flex justify-between items-center p-3 bg-red-50 border border-red-100 rounded-xl">
                            <div>
                                <div className="font-bold text-red-900 text-sm">{emp?.name}</div>
                                <div className="text-xs text-red-600">Fin: {abs.endDate} • {abs.type === 'sick' ? 'Maladie' : 'Congés'}</div>
                            </div>
                            <button
                                onClick={() => deleteAbsence(abs.id)}
                                className="p-1.5 bg-white text-red-400 rounded-lg hover:text-red-600 hover:bg-red-50"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
