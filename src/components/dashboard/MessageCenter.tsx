"use client";

import { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '@/lib/context';

export default function MessageCenter() {
    const { state, addMessage } = useApp();
    const [inputText, setInputText] = useState('');
    const [target, setTarget] = useState<'all' | 'parents' | 'staff'>('all');

    const handleSend = () => {
        if (!inputText.trim()) return;

        addMessage({
            content: inputText,
            target,
            author: 'Direction'
        });

        setInputText('');
        toast.success(`Message envoyé à : ${target === 'all' ? 'Tout le monde' : target}`);
    };

    // Filter and sort messages for display (newest first)
    const messages = [...state.messages].sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-full flex flex-col">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
                <MessageSquare className="text-teal-500" />
                Communication
            </h2>

            {/* Compose Area */}
            <div className="bg-gray-50 p-4 rounded-2xl mb-6">
                <textarea
                    className="w-full bg-transparent border-none outline-none text-gray-700 font-medium resize-none"
                    placeholder="Écrire une annonce..."
                    rows={3}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
                    <select
                        className="bg-white border border-gray-200 text-xs font-bold uppercase rounded-lg px-2 py-1 outline-none text-gray-500"
                        value={target}
                        onChange={(e) => setTarget(e.target.value as 'all' | 'parents' | 'staff')}
                    >
                        <option value="all">Tout le monde</option>
                        <option value="parents">Parents Uniquement</option>
                        <option value="staff">Équipe Uniquement</option>
                    </select>
                    <button
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className="p-2 bg-teal-500 text-white rounded-xl hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>

            {/* History */}
            <div className="flex-grow overflow-y-auto space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase">Historique Récent</label>
                {messages.length === 0 && <div className="text-sm text-gray-400 italic">Aucun message envoyé.</div>}

                {messages.map(msg => (
                    <div key={msg.id} className="p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
                        <div className="flex justify-between items-start mb-1">
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${msg.target === 'all' ? 'bg-blue-100 text-blue-600' :
                                msg.target === 'parents' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'
                                }`}>
                                {msg.target}
                            </span>
                            <span className="text-[10px] text-gray-300">
                                {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{msg.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
