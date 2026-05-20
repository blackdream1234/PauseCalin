"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/auth';
import { Lock, Mail, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const user = await login(email, password);

        if (user) {
            // Allow transition animation
            if (user.role === 'admin') router.push('/admin');
            else if (user.role === 'employee') router.push('/employee');
            else router.push('/parent');
        } else {
            setError('Identifiants invalides (Essayez: admin@pause-calin.fr / password)');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-teal-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <Link href="/" className="inline-flex items-center text-teal-600 mb-8 hover:text-teal-800 transition-colors">
                    <ChevronLeft size={20} />
                    Retour à l&apos;accueil
                </Link>

                <div className="bg-white rounded-3xl p-8 shadow-xl border border-teal-100">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">Connexion</h1>
                        <p className="text-gray-500 text-sm">Espace réservé aux parents et au personnel</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                                    placeholder="nom@exemple.fr"
                                    required
                                />
                                <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Mot de passe</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                                <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-teal-500 text-white font-bold rounded-xl shadow-lg hover:bg-teal-600 focus:ring-4 focus:ring-teal-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Connexion en cours...' : 'Se connecter'}
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
                        Pause Câlin - Application Sécurisée
                    </div>
                </div>
            </div>
        </div>
    );
}
