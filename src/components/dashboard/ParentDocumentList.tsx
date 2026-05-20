"use client";

import { FileText, CheckCircle, PenTool } from 'lucide-react';
import { useApp } from '@/lib/context';
import { toast } from 'sonner';

export default function ParentDocumentList({ childId }: { childId: string }) {
    const { state, signDocument } = useApp();

    const myDocs = state.documents.filter(d => d.assignedToChildId === childId);

    const handleSign = (docId: string) => {
        if (confirm("Confirmer la signature numérique de ce document ?")) {
            signDocument(docId);
            toast.success("Document signé avec succès !");
        }
    };

    if (myDocs.length === 0) return null;

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mt-8">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-gray-800">
                <FileText className="text-purple-500" />
                Documents & Contrats
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
                {myDocs.map(doc => (
                    <div key={doc.id} className={`p-4 rounded-xl border-2 transition-all ${doc.status === 'pending' ? 'border-orange-100 bg-orange-50' : 'border-green-100 bg-white'}`}>
                        <div className="flex justify-between items-start mb-3">
                            <div className="font-bold text-gray-800">{doc.title}</div>
                            {doc.status === 'pending' && (
                                <span className="bg-orange-200 text-orange-800 text-xs px-2 py-1 rounded-md font-bold animate-pulse">
                                    Action Requise
                                </span>
                            )}
                        </div>

                        {doc.status === 'pending' ? (
                            <button
                                onClick={() => handleSign(doc.id)}
                                className="w-full py-2 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 flex items-center justify-center gap-2 shadow-sm"
                            >
                                <PenTool size={16} /> Signer Maintenant
                            </button>
                        ) : (
                            <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
                                <CheckCircle size={16} />
                                Signé le {new Date(doc.signedAt!).toLocaleDateString()}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
