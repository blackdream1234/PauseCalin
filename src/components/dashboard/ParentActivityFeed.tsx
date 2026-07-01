"use client";

import { ImageIcon, Calendar } from 'lucide-react';
import { useApp } from '@/lib/context';

export default function ParentActivityFeed() {
    const { state } = useApp();

    // MOCK: Parent is logged in as parent of "Léo Dupont" (id: '1', parentId: 'p1')
    // In a real app, filtering would happen on the backend or using session user ID.
    const myChildId = '1';

    const myActivities = state.activities.filter(act =>
        act.participantChildIds?.includes(myChildId)
    );

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <ImageIcon className="text-purple-500" />
                Activités de la semaine
            </h2>

            {myActivities.length === 0 && (
                <div className="text-center py-10 bg-white rounded-3xl border border-gray-100">
                    <div className="inline-block p-4 bg-purple-50 rounded-full mb-3">
                        <ImageIcon className="text-purple-300" size={32} />
                    </div>
                    <div className="text-gray-400 font-medium">Aucune activité récente.</div>
                    <div className="text-xs text-gray-300 mt-1">Les photos apparaîtront ici.</div>
                </div>
            )}

            {myActivities.map(act => (
                <div key={act.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Header */}
                    <div className="p-6 border-b border-gray-50 flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg text-gray-900">{act.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                <Calendar size={14} />
                                {new Date(act.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </div>
                        </div>
                        <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-full uppercase tracking-wide">
                            {act.roomId}
                        </span>
                    </div>

                    {/* Photos Grid */}
                    {act.photos && act.photos.length > 0 && (
                        <div className="grid grid-cols-2 gap-1 p-1 bg-gray-50">
                            {act.photos.map((photo, i) => (
                                <div key={i} className={`aspect-video relative overflow-hidden ${act.photos && act.photos.length === 1 ? 'col-span-2' : ''}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={photo} alt="" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Description */}
                    <div className="p-6">
                        <p className="text-gray-600 leading-relaxed">{act.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
