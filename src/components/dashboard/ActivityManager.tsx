"use client";

import { useState } from 'react';
import { useApp, Activity } from '@/lib/context';
import { Plus, Image as ImageIcon, Users, X } from 'lucide-react';
import { toast } from 'sonner';

export default function ActivityManager() {
    const { state, addActivity } = useApp();
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState<Partial<Activity>>({
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        roomId: 'Les Petits Loups',
        assignedEmployeeIds: [],
        participantChildIds: []
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || !formData.date) {
            toast.error("Titre et date requis.");
            return;
        }

        addActivity({
            ...formData,
            photos: ['https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=500&q=60'] // Mock Photo
        } as Activity);

        toast.success("Activité publiée !");
        setIsFormOpen(false);
        setFormData({
            title: '',
            description: '',
            date: new Date().toISOString().split('T')[0],
            roomId: 'Les Petits Loups',
            assignedEmployeeIds: [],
            participantChildIds: []
        });
    };

    const toggleChild = (childId: string) => {
        const current = formData.participantChildIds || [];
        if (current.includes(childId)) {
            setFormData({ ...formData, participantChildIds: current.filter(id => id !== childId) });
        } else {
            setFormData({ ...formData, participantChildIds: [...current, childId] });
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <ImageIcon className="text-purple-500" />
                    Activités & Photos
                </h2>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition-colors shadow-sm"
                >
                    <Plus size={18} />
                    <span className="hidden md:inline">Créer</span>
                </button>
            </div>

            {/* List of Recent Activities */}
            <div className="space-y-4 overflow-y-auto max-h-[400px]">
                {state.activities.map(act => (
                    <div key={act.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex gap-4">
                        <div className="w-24 h-24 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            {act.photos?.[0] && <img src={act.photos[0]} alt="Activity" className="w-full h-full object-cover" />}
                        </div>
                        <div className="flex-grow">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-800">{act.title}</h3>
                                <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-lg border">{act.date}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{act.description}</p>
                            <div className="flex items-center gap-4 mt-3 text-xs font-bold text-gray-400 uppercase">
                                <span className="flex items-center gap-1"><Users size={12} /> {act.participantChildIds?.length || 0} Enfants</span>
                                <span className="flex items-center gap-1"><ImageIcon size={12} /> {act.photos?.length || 0} Photos</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Creation Modal */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h3 className="text-xl font-bold text-gray-800">
                                Nouvelle Activité
                            </h3>
                            <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Titre de l&apos;activité</label>
                                <input
                                    type="text"
                                    placeholder="ex: Atelier Peinture"
                                    className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-100 font-medium"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Date</label>
                                    <input
                                        type="date"
                                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-100 font-medium"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Salle</label>
                                    <select
                                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-100 font-medium"
                                        value={formData.roomId}
                                        onChange={e => setFormData({ ...formData, roomId: e.target.value })}
                                    >
                                        <option value="Les Petits Loups">Les Petits Loups</option>
                                        <option value="Jardin">Jardin</option>
                                        <option value="Salle de Motricité">Salle de Motricité</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Description</label>
                                <textarea
                                    className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-purple-100 font-medium min-h-[100px]"
                                    placeholder="Qu'avons-nous fait aujourd'hui ?"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            {/* Child Selector */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Participants ({formData.participantChildIds?.length})</label>
                                <div className="flex flex-wrap gap-2 max-h-[150px] overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-100">
                                    {state.children.map(child => (
                                        <button
                                            key={child.id}
                                            type="button"
                                            onClick={() => toggleChild(child.id)}
                                            className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${formData.participantChildIds?.includes(child.id)
                                                ? 'bg-purple-600 text-white shadow-md'
                                                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                                                }`}
                                        >
                                            {child.firstName}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                <ImageIcon className="mx-auto text-gray-400 mb-2 group-hover:scale-110 transition-transform" size={32} />
                                <div className="font-bold text-gray-500">Ajouter des photos (Mock)</div>
                                <div className="text-xs text-gray-400">Glisser-déposer ou cliquer</div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
                            >
                                Publier l&apos;Activité
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
