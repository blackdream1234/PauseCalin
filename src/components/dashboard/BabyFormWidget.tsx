import { useState } from 'react';
import type { FormEvent } from 'react';
import { X, Save, UserPlus, Trash2, AlertTriangle } from 'lucide-react';
import { useApp, Child } from '../../lib/context';
import { toast } from 'sonner';

interface BabyFormProps {
    existingChild: Child | null;
    onClose: () => void;
}

export default function BabyFormWidget({ existingChild, onClose }: BabyFormProps) {
    const { addChild, updateChild } = useApp();

    const [formData, setFormData] = useState<Partial<Child>>(
        existingChild || {
            firstName: '',
            lastName: '',
            dob: '',
            group: '',
            allergies: [],
            medicalNotes: '',
            authorizedPickups: [],
            parentId: 'new_parent', // Mock default
            isPresent: false
        }
    );

    const [allergyInput, setAllergyInput] = useState('');
    const [pickupInput, setPickupInput] = useState('');

    const getRecommendedGroup = (dob: string) => {
        if (!dob) return '';
        const birthDate = new Date(dob);
        if (Number.isNaN(birthDate.getTime())) return '';
        const ageInMonths = (Date.now() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 30.44);

        if (ageInMonths < 12) return 'Les Bébés (0-12m)';
        if (ageInMonths < 24) return 'Les Moyens (12-24m)';
        return 'Les Grands (24m+)';
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!formData.firstName || !formData.lastName || !formData.dob) {
            toast.error("Nom, Prénom et Date de naissance requis.");
            return;
        }

        if (existingChild) {
            updateChild(existingChild.id, formData);
            toast.success("Profil enfant mis à jour !");
        } else {
            addChild(formData as Omit<Child, 'id'>);
            toast.success("Nouvel enfant inscrit !");
        }
        onClose();
    };

    const addAllergy = () => {
        if (allergyInput.trim()) {
            setFormData((prev: Partial<Child>) => ({
                ...prev,
                allergies: [...(prev.allergies || []), allergyInput.trim()]
            }));
            setAllergyInput('');
        }
    };

    const addPickup = () => {
        if (pickupInput.trim()) {
            setFormData((prev: Partial<Child>) => ({
                ...prev,
                authorizedPickups: [...(prev.authorizedPickups || []), pickupInput.trim()]
            }));
            setPickupInput('');
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-gray-800">
                    {existingChild ? 'Modifier Dossier Enfant' : 'Nouvelle Inscription'}
                </h3>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8">

                {/* 1. Identity */}
                <section className="space-y-4">
                    <h4 className="flex items-center gap-2 font-bold text-blue-600 border-b pb-2">
                        1. Identité de l&apos;enfant
                    </h4>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Prénom</label>
                            <input
                                type="text"
                                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                                value={formData.firstName}
                                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Nom</label>
                            <input
                                type="text"
                                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                                value={formData.lastName}
                                onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-bold text-gray-800">Photo de l&apos;enfant</h3>
                            <div className="w-full h-32 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center text-gray-400 text-sm">
                                Cliquer pour ajouter une photo
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Date de Naissance</label>
                            <input
                                type="date"
                                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                                value={formData.dob}
                                onChange={e => {
                                    const dobValue = e.target.value;
                                    const recommendedGroup = existingChild ? formData.group : getRecommendedGroup(dobValue);
                                    const nextState = { ...formData, dob: dobValue, group: recommendedGroup };
                                    if (!existingChild && formData.group !== recommendedGroup && recommendedGroup) {
                                        toast.info(`Groupe suggéré : ${recommendedGroup}`);
                                    }
                                    setFormData(nextState);
                                }}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Groupe Assigné (Auto)</label>
                            <select
                                className="w-full p-3 bg-blue-50/50 rounded-xl border border-blue-100 outline-none focus:ring-2 focus:ring-blue-100 font-medium text-blue-800"
                                value={formData.group}
                                onChange={e => setFormData({ ...formData, group: e.target.value })}
                            >
                                <option value="">Choisir...</option>
                                <option value="Les Bébés (0-12m)">Les Bébés (0-12m)</option>
                                <option value="Les Moyens (12-24m)">Les Moyens (12-24m)</option>
                                <option value="Les Grands (24m+)">Les Grands (24m+)</option>
                                <option value="Les Petits Loups">Les Petits Loups (Mixte)</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* 2. Medical */}
                <section className="space-y-4">
                    <h4 className="flex items-center gap-2 font-bold text-red-500 border-b pb-2">
                        <AlertTriangle size={18} /> 2. Informations Médicales Crutiales
                    </h4>

                    <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                        <label className="text-sm font-bold text-red-800 block mb-2">ALLERGIES & INTOLÉRANCES</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Ajouter une allergie..."
                                className="flex-grow p-3 bg-white rounded-xl border border-red-200 outline-none focus:ring-2 focus:ring-red-100 text-sm"
                                value={allergyInput}
                                onChange={e => setAllergyInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addAllergy())}
                            />
                            <button
                                type="button"
                                onClick={addAllergy}
                                className="px-4 bg-red-100 text-red-700 font-bold rounded-xl hover:bg-red-200"
                            >
                                +
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                            {formData.allergies?.map((a: string, i: number) => (
                                <span key={i} className="px-4 py-2 bg-red-500 text-white shadow-sm text-sm font-bold rounded-lg flex items-center gap-2">
                                    ⚠️ {a}
                                    <button
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, allergies: prev.allergies?.filter((_: string, idx: number) => idx !== i) }))}
                                        className="hover:text-red-200"
                                    ><X size={14} /></button>
                                </span>
                            ))}
                            {(!formData.allergies || formData.allergies.length === 0) && (
                                <span className="text-sm text-gray-400 italic">Aucune allergie signalée.</span>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Notes Médicales / PAI</label>
                        <textarea
                            className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 font-medium text-sm min-h-[100px]"
                            placeholder="Traitements en cours, médecin traitant, consignes spécifiques..."
                            value={formData.medicalNotes}
                            onChange={e => setFormData({ ...formData, medicalNotes: e.target.value })}
                        />
                    </div>
                </section>

                {/* 3. Safety & Pickups */}
                <section className="space-y-4">
                    <h4 className="flex items-center gap-2 font-bold text-green-600 border-b pb-2">
                        3. Sécurité & Départs
                    </h4>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Personnes autorisées à récupérer l&apos;enfant (hors parents)</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Nom & Lien de parenté..."
                                className="flex-grow p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-100 text-sm"
                                value={pickupInput}
                                onChange={e => setPickupInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addPickup())}
                            />
                            <button
                                type="button"
                                onClick={addPickup}
                                className="px-4 bg-green-100 text-green-700 font-bold rounded-xl hover:bg-green-200"
                            >
                                +
                            </button>
                        </div>
                        <div className="space-y-2 mt-2">
                            {formData.authorizedPickups?.map((p: string, i: number) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-green-50 text-green-800 text-sm font-medium rounded-xl border border-green-100">
                                    <div className="flex items-center gap-2"><UserPlus size={16} /> {p}</div>
                                    <button
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, authorizedPickups: prev.authorizedPickups?.filter((_: string, idx: number) => idx !== i) }))}
                                        className="text-green-600 hover:text-green-800"
                                    ><Trash2 size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="flex justify-end pt-4 border-t sticky bottom-0 bg-white pb-4">
                    <button
                        type="submit"
                        className="flex items-center gap-2 px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl active:scale-95"
                    >
                        <Save size={20} />
                        {existingChild ? 'Enregistrer Modifications' : 'Valider Inscription'}
                    </button>
                </div>

            </form>
        </div>
    );
}
