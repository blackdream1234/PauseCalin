"use client";

import { useState } from 'react';
import { Search, Plus, MoreVertical, Briefcase, UserCheck } from 'lucide-react';
import { useApp, Employee } from '@/lib/context';
import EmployeeForm from './EmployeeForm';

export default function EmployeeList() {
    const { state } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

    const filteredEmployees = state.employees.filter(e =>
        e.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (emp: Employee) => {
        setEditingEmployee(emp);
        setIsFormOpen(true);
    };

    const handleAddNew = () => {
        setEditingEmployee(null);
        setIsFormOpen(true);
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <Briefcase className="text-blue-500" />
                    Gestion du Personnel
                </h2>
                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-grow md:flex-grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                    <button
                        onClick={handleAddNew}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        <Plus size={18} />
                        <span className="hidden md:inline">Ajouter</span>
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold text-left">
                        <tr>
                            <th className="p-4 rounded-l-xl">Employé</th>
                            <th className="p-4">Rôle</th>
                            <th className="p-4">Qualifications</th>
                            <th className="p-4">Présence</th>
                            <th className="p-4 rounded-r-xl">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredEmployees.map(emp => (
                            <tr key={emp.id} className="group hover:bg-gray-50 transition-colors">
                                <td className="p-4 flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${emp.role === 'admin' ? 'bg-purple-500' : 'bg-blue-500'}`}>
                                        {emp.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-800">{emp.name}</div>
                                        <div className="text-xs text-gray-400">{emp.contractType}</div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${emp.role === 'admin' ? 'bg-purple-100 text-purple-600' :
                                            emp.role === 'nurse' ? 'bg-teal-100 text-teal-600' :
                                                'bg-gray-100 text-gray-600'
                                        }`}>
                                        {emp.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex flex-wrap gap-1">
                                        {emp.qualifications?.slice(0, 2).map((q, i) => (
                                            <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">{q}</span>
                                        ))}
                                        {(emp.qualifications?.length || 0) > 2 && (
                                            <span className="text-xs text-gray-400">+{(emp.qualifications?.length || 0) - 2}</span>
                                        )}
                                    </div>
                                </td>
                                <td className="p-4">
                                    {emp.isPresent ? (
                                        <div className="flex items-center gap-1 text-green-600 text-xs font-bold">
                                            <UserCheck size={14} /> Sur site
                                        </div>
                                    ) : (
                                        <span className="text-gray-400 text-xs">Absent</span>
                                    )}
                                </td>
                                <td className="p-4">
                                    <button
                                        onClick={() => handleEdit(emp)}
                                        className="p-2 hover:bg-gray-200 rounded-lg text-gray-500"
                                    >
                                        <MoreVertical size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isFormOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <EmployeeForm
                        existingEmployee={editingEmployee}
                        onClose={() => setIsFormOpen(false)}
                    />
                </div>
            )}
        </div>
    );
}
