"use client";

import { useApp } from '@/lib/context';
import { Bell, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function NotificationCenter() {
    const { state, markNotificationRead } = useApp();
    const [isOpen, setIsOpen] = useState(false);

    const unreadCount = state.notifications.filter(n => !n.read).length;

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 bg-white rounded-xl border border-gray-100 shadow-sm hover:bg-gray-50 transition-colors"
            >
                <Bell size={20} className="text-gray-600" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm animate-pulse">
                        {unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-[100]"
                    >
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-800 text-sm">Notifications</h3>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={16} />
                            </button>
                        </div>

                        <div className="max-h-[300px] overflow-y-auto">
                            {state.notifications.length === 0 ? (
                                <div className="p-8 text-center text-gray-400 text-sm">
                                    Aucune notification.
                                </div>
                            ) : (
                                <div>
                                    {state.notifications.map(notif => (
                                        <div
                                            key={notif.id}
                                            className={`p-4 border-b border-gray-50 flex gap-3 ${notif.read ? 'bg-white opacity-60' : 'bg-blue-50/30'}`}
                                        >
                                            <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${notif.type === 'alert' ? 'bg-red-500' :
                                                    notif.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                                                }`} />
                                            <div className="flex-1">
                                                <p className={`text-sm ${notif.read ? 'text-gray-500' : 'text-gray-800 font-medium'}`}>
                                                    {notif.message}
                                                </p>
                                                <div className="flex justify-between items-center mt-2">
                                                    <span className="text-[10px] text-gray-400">
                                                        {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                    {!notif.read && (
                                                        <button
                                                            onClick={() => markNotificationRead(notif.id)}
                                                            className="text-[10px] text-blue-600 font-bold hover:underline flex items-center gap-1"
                                                        >
                                                            <Check size={10} /> Marquer lu
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
