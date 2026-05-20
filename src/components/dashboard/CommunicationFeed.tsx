"use client";

import { useApp } from '@/lib/context';
import { Bell } from 'lucide-react';

export default function CommunicationFeed({ role }: { role: 'parents' | 'staff' }) {
    const { state } = useApp();

    // Filter messages: "all" OR specific role
    const messages = state.messages
        .filter(m => m.target === 'all' || m.target === role)
        .sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());

    if (messages.length === 0) return null; // Don't show if empty

    return (
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg mb-8">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b border-white/20 pb-2">
                <Bell className="animate-bounce" size={20} />
                Annonces de la Direction
            </h3>

            <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                {messages.map(msg => (
                    <div key={msg.id} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold text-indigo-100 bg-indigo-900/30 px-2 py-0.5 rounded-full">
                                {new Date(msg.sentAt).toLocaleDateString()} • {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                        <p className="font-medium text-white/90 leading-relaxed">
                            {msg.content}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
