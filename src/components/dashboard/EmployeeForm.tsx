"use client";

import { useState } from 'react';
import { X, Save } from 'lucide-react';
import { useApp, Employee, Role, ContractType } from '@/lib/context';
import { toast } from 'sonner';

interface EmployeeFormProps {
    existingEmployee: Employee | null;
    onClose: () => void;
}

export default function EmployeeForm({ existingEmployee, onClose }: EmployeeFormProps) {
    const { addEmployee, updateEmployee } = useApp();

    const [formData, setFormData] = useState<Partial<Employee>>(
        existingEmployee || {
            name: '',
            role: 'employee',
            contractType: 'CDI',
            qualifications: [],
            assignedGroup: 'Les Petits Loups',
            email: '',
            phone: '',
            isPresent: true
        }
    );

    const [qualInput, setQualInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name) {
            toast.error("Le nom est obligatoire.");
            return;
        }

        if (existingEmployee) {
            updateEmployee(existingEmployee.id, formData);
            toast.success("Fiche employé mise à jour !");
        } else {
            addEmployee(formData as Omit<Employee, 'id'>);
            toast.success("Nouvel employé ajouté !");
        }
        onClose();
    };

    const addQual = () => {
        if (qualInput.trim()) {
            setFormData(prev => ({
                ...prev,
                qualifications: [...(prev.qualifications || []), qualInput.trim()]
            }));
            setQualInput('');
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-gray-800">
                    {existingEmployee ? 'Modifier Employé' : 'Recruter Employé'}
                </h3>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Nom Complet</label>
                    <input
                        type="text"
                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Rôle</label>
                        <select
                            className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                            value={formData.role}
                            onChange={e => setFormData({ ...formData, role: e.target.value as Role })}
                        >
                            <option value="employee">Employé Polyvalent</option>
                            <option value="nurse">Infirmière / Auxiliaire</option>
                            <option value="admin">Administrateur</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Contrat</label>
                        <select
                            className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                            value={formData.contractType}
                            onChange={e => setFormData({ ...formData, contractType: e.target.value as ContractType })}
                        >
                            <option value="CDI">CDI</option>
                            <option value="CDD">CDD</option>
                            <option value="Stage">Stage</option>
                            <option value="Interim">Intérim</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Qualifications & Diplômes</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="ex: CAP Petite Enfance"
                            className="flex-grow p-3 bg-white rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 text-sm"
                            value={qualInput}
                            onChange={e => setQualInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addQual())}
                        />
                        <button
                            type="button"
                            onClick={addQual}
                            className="px-4 bg-blue-100 text-blue-700 font-bold rounded-xl hover:bg-blue-200"
                        >
                            +
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {formData.qualifications?.map((q, i) => (
                            <span key={i} className="px-3 py-1 bg-blue-50 text-blue-800 text-xs font-bold rounded-full flex items-center gap-2">
                                {q}
                                <button
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, qualifications: prev.qualifications?.filter((_, idx) => idx !== i) }))}
                                    className="hover:text-blue-950"
                                >×</button>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                    <h4 className="font-bold text-gray-600">Coordonnées</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full p-3 bg-white rounded-xl border border-gray-200 text-sm"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                        <input
                            type="tel"
                            placeholder="Téléphone"
                            className="w-full p-3 bg-white rounded-xl border border-gray-200 text-sm"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                        <Save size={20} />
                        Enregistrer Employé
                    </button>
                </div>

            </form>
        </div>
    );
}
