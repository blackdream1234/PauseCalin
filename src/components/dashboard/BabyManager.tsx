"use client";

import { useState } from 'react';
import { useApp, Child } from '@/lib/context';
import { Plus, Search, MoreVertical, Trash2 } from 'lucide-react';
import BabyFormWidget from './BabyFormWidget';
import BabyProfile from './BabyProfile';
import ConfirmModal from '../ui/ConfirmModal'; // New Import
import { motion, AnimatePresence } from 'framer-motion';

export default function BabyManager() {
    const { state, archiveChild } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingChild, setEditingChild] = useState<Child | null>(null);
    const [viewingChildId, setViewingChildId] = useState<string | null>(null);

    // Deletion State
    const [childToDelete, setChildToDelete] = useState<Child | null>(null);

    const filteredChildren = state.children.filter(c =>
        c.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.lastName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (child: Child) => {
        setEditingChild(child);
        setIsFormOpen(true);
    };

    const handleAddNew = () => {
        setEditingChild(null);
        setIsFormOpen(true);
    };

    const confirmDelete = () => {
        if (childToDelete) {
            archiveChild(childToDelete.id);
            setChildToDelete(null);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 h-full flex flex-col">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-bold text-gray-800">Gestion Enfants</h2>
                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-grow md:flex-grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                    <button
                        onClick={handleAddNew}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-sm active:scale-95"
                    >
                        <Plus size={18} />
                        <span className="hidden md:inline">Ajouter</span>
                    </button>
                </div>
            </div>

            <div className="overflow-y-auto flex-grow pr-2 space-y-3">
                <AnimatePresence>
                    {filteredChildren.map(child => (
                        <motion.div
                            key={child.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            className="group p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-all border border-gray-100 flex items-center justify-between cursor-pointer"
                            onClick={() => setViewingChildId(child.id)}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-lg border-2 border-white shadow-sm">
                                    {child.firstName.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-800">{child.firstName} {child.lastName}</div>
                                    <div className="text-xs text-gray-500 font-medium">{child.group}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                {child.isPresent ? (
                                    <span className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm" title="Présent"></span>
                                ) : (
                                    <span className="w-3 h-3 bg-gray-300 rounded-full border-2 border-white" title="Absent"></span>
                                )}

                                <button
                                    onClick={(e) => { e.stopPropagation(); handleEdit(child); }}
                                    className="p-2 bg-white rounded-xl text-gray-400 hover:text-blue-600 hover:shadow-sm opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <MoreVertical size={18} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setChildToDelete(child); }}
                                    className="p-2 bg-white rounded-xl text-red-300 hover:text-red-600 hover:shadow-sm opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {filteredChildren.length === 0 && (
                    <div className="text-center py-10 text-gray-400">Aucun enfant trouvé.</div>
                )}
            </div>

            <AnimatePresence>
                {isFormOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <BabyFormWidget
                            existingChild={editingChild}
                            onClose={() => {
                                setIsFormOpen(false);
                                setEditingChild(null);
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Profile View Modal */}
            {viewingChildId && (
                <BabyProfile
                    childId={viewingChildId}
                    onClose={() => setViewingChildId(null)}
                />
            )}

            <ConfirmModal
                isOpen={!!childToDelete}
                title="Archiver ce dossier ?"
                description={`Êtes-vous sûr de vouloir archiver ${childToDelete?.firstName} ? L'accès sera révoqué pour les parents.`}
                confirmText="Archiver"
                isDestructive={true}
                onConfirm={confirmDelete}
                onCancel={() => setChildToDelete(null)}
            />
        </div>
    );
}
