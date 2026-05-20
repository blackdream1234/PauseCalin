"use client";

import { Moon, Utensils, Music, Play, Baby, ClipboardList, AlertCircle, LucideIcon } from 'lucide-react';
import { useApp, LogType } from '@/lib/context';

const ICONS: Record<LogType, LucideIcon> = {
    bottle: Utensils,
    nap: Moon,
    diaper: Baby,
    activity: Music,
    arrival: Play,
    departure: Play, // Reuse play for simplicity or add another icon
};

const COLORS: Record<LogType, string> = {
    bottle: 'text-orange-500 bg-orange-50',
    nap: 'text-purple-500 bg-purple-50',
    diaper: 'text-blue-500 bg-blue-50',
    activity: 'text-green-500 bg-green-50',
    arrival: 'text-gray-500 bg-gray-50',
    departure: 'text-gray-500 bg-gray-50',
};

export default function DailyTimeline({ childId }: { childId: string }) {
    const { state } = useApp();

    // Filter logs for this specific child
    const childLogs = state.logs.filter(log => log.childId === childId);

    if (childLogs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <ClipboardList size={48} className="mb-4 opacity-50" />
                <p>Aucune activité enregistrée aujourd&apos;hui pour le moment.</p>
            </div>
        );
    }

    return (
        <div className="relative border-l-2 border-gray-100 ml-4 space-y-8">
            {childLogs.map((log) => {
                const Icon = ICONS[log.type] || AlertCircle;
                const colorClass = COLORS[log.type] || 'text-gray-500 bg-gray-50';

                return (
                    <div key={log.id} className="relative pl-8">
                        {/* Icon Marker */}
                        <div className={`absolute -left-[19px] w-10 h-10 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${colorClass}`}>
                            <Icon size={18} />
                        </div>

                        {/* Content */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <h4 className="font-bold text-gray-800 text-lg">{log.label}</h4>
                            <span className="text-xs font-mono font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-md w-fit">
                                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{log.description || `Enregistré par ${log.author}`}</p>
                    </div>
                );
            })}
        </div>
    );
}
