"use client";

import { useState } from 'react';
import { Plus, AlertTriangle, Calendar as CalendarIcon, Trash2, Ban } from 'lucide-react';
import { useApp, Shift } from '@/lib/context';
import { toast } from 'sonner';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const HOURS = Array.from({ length: 11 }, (_, i) => i + 7); // 7h to 18h

export default function WeeklySchedule() {
    const { state, addShift, deleteShift } = useApp();
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

    // --- Intelligence: Ratio & Conflicts ---
    const getDailyStats = (dayIndex: number) => {
        const totalChildren = state.children.length;
        const dayShifts = state.shifts.filter(s => s.dayOfWeek === dayIndex + 1);
        const uniqueStaff = new Set(dayShifts.map(s => s.employeeId)).size;
        const requiredStaff = Math.ceil(totalChildren / 5);
        const isUnderstaffed = uniqueStaff < requiredStaff;
        return { totalChildren, uniqueStaff, requiredStaff, isUnderstaffed };
    };

    const handleAddShift = (dayIndex: number, hour: number) => {
        if (!selectedEmployeeId) {
            toast.error("Veuillez d'abord sélectionner un employé à gauche.");
            return;
        }

        const employee = state.employees.find(e => e.id === selectedEmployeeId);
        if (!employee) return;

        // 1. Strict Absence Check
        // Simplified: If employee has ANY absence record currently active, block for the week.
        const isAbsent = state.absences.some(a => a.employeeId === selectedEmployeeId);
        if (isAbsent) {
            toast.error(`IMPOSSIBLE: ${employee.name} est marqué(e) ABSENT(E).`);
            return;
        }

        // 2. Strict Double Booking Check
        const isBusy = state.shifts.some(s =>
            s.employeeId === selectedEmployeeId &&
            s.dayOfWeek === dayIndex + 1 &&
            parseInt(s.startTime) <= hour &&
            parseInt(s.endTime) > hour
        );

        if (isBusy) {
            toast.error(`IMPOSSIBLE: ${employee.name} travaille déjà à cette heure.`);
            return;
        }

        const newShift: Omit<Shift, 'id'> = {
            employeeId: selectedEmployeeId,
            roomId: 'Les Petits Loups',
            dayOfWeek: dayIndex + 1,
            startTime: `${hour.toString().padStart(2, '0')}:00`,
            endTime: `${(hour + 1).toString().padStart(2, '0')}:00`
        };

        addShift(newShift);
        toast.success(`Shift ajouté pour ${employee.name}`);
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <CalendarIcon className="text-orange-500" />
                    Planning Hebdomadaire
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-full"></div> Présent</span>
                    <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-100 border border-red-300 rounded-full"></div> Manquant</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
                {/* 1. Staff Selector Tool */}
                <div className="col-span-1 space-y-4">
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <h3 className="font-bold text-gray-700 mb-3 text-sm">1. Sélectionner Staff</h3>
                        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                            {state.employees.map(emp => {
                                const isAbsent = state.absences.some(a => a.employeeId === emp.id);
                                return (
                                    <button
                                        key={emp.id}
                                        onClick={() => setSelectedEmployeeId(emp.id)}
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left relative overflow-hidden ${selectedEmployeeId === emp.id
                                            ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-200'
                                            : 'bg-white hover:bg-blue-50 text-gray-700 border border-gray-100'
                                            } ${isAbsent ? 'opacity-75 grayscale' : ''}`}
                                    >
                                        {/* diagonal stripe if absent */}
                                        {isAbsent && (
                                            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,0,0,0.1),rgba(255,0,0,0.1)_10px,transparent_10px,transparent_20px)] pointer-events-none"></div>
                                        )}

                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold relative z-10 ${selectedEmployeeId === emp.id ? 'bg-white/20' : 'bg-gray-100'
                                            }`}>
                                            {emp.name.charAt(0)}
                                        </div>
                                        <div className="flex-1 min-w-0 relative z-10">
                                            <div className="font-bold truncate flex items-center justify-between">
                                                {emp.name}
                                                {isAbsent && <Ban size={12} className="text-red-500" />}
                                            </div>
                                            <div className={`text-xs opacity-80 truncate`}>{isAbsent ? 'ABSENT' : emp.role}</div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 text-orange-800 text-xs">
                        <h4 className="font-bold mb-1 flex items-center gap-1"><AlertTriangle size={14} /> Intelligence</h4>
                        <p>Sélectionnez un employé puis cliquez sur une case horaire pour l&apos;assigner.</p>
                    </div>
                </div>

                {/* 2. The Calendar Grid */}
                <div className="col-span-3 overflow-x-auto">
                    <div className="min-w-[700px]">
                        <div className="grid grid-cols-6 gap-1 mb-1">
                            <div className="font-bold text-gray-400 text-xs text-center p-2">HEURE</div>
                            {DAYS.map((day, i) => {
                                const stats = getDailyStats(i);
                                return (
                                    <div key={day} className="text-center p-2">
                                        <div className="font-bold text-gray-800">{day}</div>
                                        {stats.isUnderstaffed ? (
                                            <div className="text-[10px] bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full inline-block mt-1 animate-pulse">
                                                ⚠️ Manque {stats.requiredStaff - stats.uniqueStaff}
                                            </div>
                                        ) : (
                                            <div className="text-[10px] bg-green-100 text-green-600 font-bold px-2 py-0.5 rounded-full inline-block mt-1">
                                                ✅ OK
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {HOURS.map(hour => (
                            <div key={hour} className="grid grid-cols-6 gap-1 mb-1 items-stretch group">
                                <div className="text-xs text-gray-400 font-medium text-center py-3 bg-gray-50 rounded-lg">
                                    {hour}h - {hour + 1}h
                                </div>

                                {DAYS.map((day, dayIndex) => {
                                    const slotShifts = state.shifts.filter(s =>
                                        s.dayOfWeek === dayIndex + 1 &&
                                        parseInt(s.startTime) <= hour &&
                                        parseInt(s.endTime) > hour
                                    );

                                    return (
                                        <div
                                            key={`${day}-${hour}`}
                                            onClick={() => handleAddShift(dayIndex, hour)}
                                            className={`
                                                relative p-1 rounded-lg border border-dashed border-gray-100 min-h-[50px] transition-all
                                                ${slotShifts.length > 0 ? 'bg-blue-50/30' : 'hover:bg-blue-50 cursor-pointer'}
                                            `}
                                        >
                                            {slotShifts.length === 0 && (
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                                                    <Plus size={16} className="text-blue-300" />
                                                </div>
                                            )}

                                            <div className="space-y-1">
                                                {slotShifts.map(shift => {
                                                    const emp = state.employees.find(e => e.id === shift.employeeId);
                                                    if (!emp) return null;
                                                    const isAbsent = state.absences.some(a => a.employeeId === emp.id);

                                                    return (
                                                        <div
                                                            key={shift.id}
                                                            className={`flex items-center justify-between text-[10px] bg-white border shadow-sm p-1.5 rounded-md group/shift ${isAbsent ? 'border-red-500 bg-red-50 text-red-800' : 'border-blue-100 text-gray-700'
                                                                }`}
                                                        >
                                                            <div className="font-bold truncate max-w-[80px] flex items-center gap-1">
                                                                {isAbsent && <AlertTriangle size={8} />}
                                                                {emp.name}
                                                            </div>
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); deleteShift(shift.id); }}
                                                                className="text-red-400 opacity-0 group-hover/shift:opacity-100 hover:text-red-600"
                                                            >
                                                                <Trash2 size={12} />
                                                            </button>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
