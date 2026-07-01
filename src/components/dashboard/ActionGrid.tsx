"use client";

import { Baby, Utensils, Moon, ClipboardList, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useApp } from '@/lib/context';

const ACTIONS = [
    { id: 'bottle', label: 'Biberon', icon: Utensils, color: 'bg-blue-100 text-blue-600 border-blue-200' },
    { id: 'nap', label: 'Dodo', icon: Moon, color: 'bg-purple-100 text-purple-600 border-purple-200' },
    { id: 'diaper', label: 'Change', icon: Baby, color: 'bg-orange-100 text-orange-600 border-orange-200' },
    { id: 'activity', label: 'Activité', icon: ClipboardList, color: 'bg-green-100 text-green-600 border-green-200' },
];

export default function ActionGrid({ selectedChildId }: { selectedChildId: string | null }) {
    const { addLog, state } = useApp();

    const handleAction = (action: typeof ACTIONS[0]) => {
        if (!selectedChildId) {
            toast.error("Veuillez sélectionner un enfant d'abord !");
            return;
        }

        const child = state.children.find(c => c.id === selectedChildId);

        addLog({
            childId: selectedChildId,
            label: action.label,
            type: action.id as import('@/lib/context').LogType,
            author: 'Sophie (Nurse)',
            description: `Action rapide : ${action.label}`
        });

        toast.success(`Action enregistrée pour ${child?.firstName || 'Enfant'} : ${action.label}`, {
            icon: <CheckCircle2 className="text-teal-500" />,
        });
    };

    return (
        <div className="grid grid-cols-2 gap-4">
            {ACTIONS.map((action) => (
                <button
                    key={action.id}
                    onClick={() => handleAction(action)}
                    disabled={!selectedChildId}
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all active:scale-95 hover:shadow-md cursor-pointer ${selectedChildId ? action.color : 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed'
                        }`}
                >
                    <action.icon size={32} className="mb-2" />
                    <span className="font-bold text-sm">{action.label}</span>
                </button>
            ))}
        </div>
    );
}
