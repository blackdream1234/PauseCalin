"use client";

import { X, Clock, FileText, Camera, AlertTriangle, Phone, Shield, UserPlus } from 'lucide-react';
import { useApp } from '@/lib/context';

interface BabyProfileProps {
    childId: string;
    onClose: () => void;
}

export default function BabyProfile({ childId, onClose }: BabyProfileProps) {
    const { state } = useApp();
    const child = state.children.find(c => c.id === childId);

    // Derived Data
    const childLogs = state.logs.filter(l => l.childId === childId);
    const childDocs = state.documents.filter(d => d.assignedToChildId === childId);
    // const childActivities = state.activities... (Not implemented fully yet)

    if (!child) return null;

    return (
        <div className="fixed inset-0 bg-gray-50 z-50 overflow-y-auto">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-20 px-6 py-4 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-600 border-4 border-white shadow-lg">
                        {child.firstName.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{child.firstName} {child.lastName}</h1>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-bold text-xs uppercase">{child.group}</span>
                            <span>• Né le {child.dob}</span>
                        </div>
                    </div>
                </div>
                <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                    <X size={28} />
                </button>
            </div>

            <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* 1. Left Column: Vital Info (The "Sticky" Part) */}
                <div className="space-y-6">
                    {/* Allergies Alert */}
                    {(child.allergies && child.allergies.length > 0) && (
                        <div className="bg-red-500 text-white p-6 rounded-3xl shadow-lg animate-pulse">
                            <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle size={24} />
                                <h3 className="font-bold text-xl">ATTENTION ALLERGIES</h3>
                            </div>
                            <ul className="list-disc list-inside font-medium translate-x-2">
                                {child.allergies.map((a, i) => <li key={i} className="text-lg">{a}</li>)}
                            </ul>
                        </div>
                    )}

                    {/* Medical Card */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Shield className="text-green-500" /> Sécurité & Santé
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Notes Médicales</label>
                                <p className="text-gray-700 text-sm bg-gray-50 p-3 rounded-xl mt-1">
                                    {child.medicalNotes || "Aucune note particulière."}
                                </p>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Autorisations de Départ</label>
                                <div className="mt-2 space-y-2">
                                    {child.authorizedPickups?.map((p, i) => (
                                        <div key={i} className="flex items-center gap-3 p-2 bg-green-50 rounded-xl text-green-800 text-sm font-bold">
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                                                <UserPlus size={14} />
                                            </div>
                                            {p}
                                        </div>
                                    ))}
                                    {(!child.authorizedPickups || child.authorizedPickups.length === 0) && (
                                        <div className="text-sm text-gray-400 italic">Parents uniquement.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Parents Contact */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Phone className="text-blue-500" /> Contact Parents
                        </h3>
                        <div className="p-4 bg-blue-50 rounded-2xl flex items-center justify-between">
                            <div>
                                <div className="font-bold text-blue-900">Maman</div>
                                <div className="text-sm text-blue-700">06 12 34 56 78</div>
                            </div>
                            <button className="p-2 bg-white rounded-full text-blue-600 shadow-sm hover:scale-110 transition-transform">
                                <Phone size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* 2. Middle & Right: The "Feed" (Logs, Docs, Photos) */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Tabs / Sections */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-200 text-center cursor-pointer hover:bg-blue-50 transition-colors">
                            <div className="flex justify-center mb-2"><Clock className="text-blue-500" /></div>
                            <div className="font-bold text-2xl text-gray-800">{childLogs.length}</div>
                            <div className="text-xs font-bold text-gray-400 uppercase">Logs Journaliers</div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-purple-200 text-center cursor-pointer hover:bg-purple-50 transition-colors">
                            <div className="flex justify-center mb-2"><Camera className="text-purple-500" /></div>
                            <div className="font-bold text-2xl text-gray-800">0</div>
                            <div className="text-xs font-bold text-gray-400 uppercase">Photos / Vidéos</div>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-orange-200 text-center cursor-pointer hover:bg-orange-50 transition-colors">
                            <div className="flex justify-center mb-2"><FileText className="text-orange-500" /></div>
                            <div className="font-bold text-2xl text-gray-800">{childDocs.length}</div>
                            <div className="text-xs font-bold text-gray-400 uppercase">Documents</div>
                        </div>
                    </div>

                    {/* Activity Feed (Logs) */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                        <h3 className="font-bold text-xl text-gray-800 mb-6">Journal de bord</h3>
                        <div className="space-y-8 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-100">
                            {childLogs.map(log => (
                                <div key={log.id} className="relative pl-12">
                                    <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white border-4 border-blue-100 flex items-center justify-center text-blue-500 shadow-sm">
                                        {log.type === 'bottle' && '🍼'}
                                        {log.type === 'nap' && '💤'}
                                        {log.type === 'diaper' && '🧼'}
                                        {log.type === 'arrival' && '👋'}
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-2xl rounded-tl-none">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="font-bold text-gray-800">{log.label}</span>
                                            <span className="text-xs text-gray-400 font-medium">
                                                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        {log.description && <p className="text-gray-600 text-sm">{log.description}</p>}
                                        <div className="mt-2 text-xs text-blue-400 font-bold uppercase tracking-wide">
                                            Par {log.author}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {childLogs.length === 0 && (
                                <div className="text-center py-10 text-gray-400 italic">
                                    Rien à signaler pour aujourd&apos;hui.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Documents List */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                        <h3 className="font-bold text-xl text-gray-800 mb-6">Documents & Administratif</h3>
                        <div className="space-y-3">
                            {childDocs.map(doc => (
                                <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-800">{doc.title}</div>
                                            <div className="text-xs text-gray-500 uppercase">{doc.type}</div>
                                        </div>
                                    </div>
                                    <div>
                                        {doc.status === 'pending' ? (
                                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full">
                                                En attente signature
                                            </span>
                                        ) : (
                                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                                                Signé le {new Date(doc.signedAt!).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {childDocs.length === 0 && (
                                <div className="text-center py-4 text-gray-400 text-sm">Aucun document.</div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
