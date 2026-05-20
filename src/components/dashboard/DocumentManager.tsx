"use client";

import { useState } from 'react';
import { FileText, Upload, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '@/lib/context';
import { toast } from 'sonner';

export default function DocumentManager() {
    const { state, addDocument } = useApp();
    const [selectedChild, setSelectedChild] = useState(state.children[0]?.id || '');
    const [docType, setDocType] = useState<import('@/lib/context').Document['type']>('contract');

    const handleUpload = () => {
        const child = state.children.find(c => c.id === selectedChild);
        if (!child) return;

        addDocument({
            title: docType === 'contract' ? 'Contrat d\'Accueil' : 'Autorisation Photos',
            type: docType,
            url: '#',
            assignedToChildId: selectedChild,
            signedAt: undefined
        });

        toast.success(`Document envoyé à la famille de ${child.firstName}`);
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-gray-800">
                <FileText className="text-purple-500" />
                Centre de Documents
            </h3>

            <div className="space-y-6">
                {/* Upload Section */}
                <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 space-y-4">
                    <h4 className="font-bold text-purple-800 text-sm">Envoyer un document</h4>
                    <div className="flex flex-col gap-3">
                        <select
                            className="p-2 rounded-xl border-purple-200 outline-none text-sm"
                            value={selectedChild}
                            onChange={(e) => setSelectedChild(e.target.value)}
                        >
                            {state.children.map(c => (
                                <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>
                            ))}
                        </select>
                        <select
                            className="p-2 rounded-xl border-purple-200 outline-none text-sm"
                            value={docType}
                            onChange={(e) => setDocType(e.target.value as import('@/lib/context').Document['type'])}
                        >
                            <option value="contract">Contrat d&apos;Accueil</option>
                            <option value="policy">Règlement Intérieur</option>
                            <option value="medical">Autorisation Médicale</option>
                        </select>
                        <button
                            onClick={handleUpload}
                            className="w-full py-2 bg-purple-500 text-white font-bold rounded-xl hover:bg-purple-600 flex items-center justify-center gap-2"
                        >
                            <Upload size={16} /> Envoyer
                        </button>
                    </div>
                </div>

                {/* List of Recent Docs */}
                <div className="space-y-3">
                    <h4 className="font-bold text-gray-400 text-xs uppercase tracking-wider">Documents Récents</h4>
                    {state.documents.slice(0, 5).map(doc => {
                        const child = state.children.find(c => c.id === doc.assignedToChildId);
                        return (
                            <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50">
                                <div>
                                    <div className="font-bold text-gray-800 text-sm">{doc.title}</div>
                                    <div className="text-xs text-gray-500">Pour: {child?.firstName || 'Inconnu'}</div>
                                </div>
                                <div className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${doc.status === 'signed' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                                    {doc.status === 'signed' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                    {doc.status === 'signed' ? 'Signé' : 'En attente'}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
