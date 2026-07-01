"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { Lock, Mail, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const user = await login(email, password);

    if (user) {
      // Allow transition animation
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "employee") router.push("/employee");
      else router.push("/parent");
    } else {
      setError(
        "Identifiants invalides (Essayez: admin@pause-calin.fr / password)"
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-peach-100/60 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] bg-sage-100/60 rounded-full blur-[100px]" />

      <div className="w-full max-w-md relative z-10">
        <Link
          href="/"
          className="inline-flex items-center text-brown-100 mb-6 hover:text-peach transition-colors font-medium text-sm"
        >
          <ChevronLeft size={18} />
          Retour à l&apos;accueil
        </Link>

        <div className="bg-white rounded-3xl p-8 shadow-warm-lg border border-beige-200/60">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-peach-100 flex items-center justify-center text-peach font-bold font-serif text-xl">
              P
            </div>
            <h1 className="text-2xl font-bold text-brown mb-2 font-serif">
              Connexion
            </h1>
            <p className="text-brown-100 text-sm">
              Espace réservé aux parents et au personnel
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-coral-100 text-coral text-sm p-3 rounded-xl text-center border border-coral-200/50">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-brown">Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-beige-300 bg-cream/50 focus:border-peach focus:ring-2 focus:ring-peach-100 outline-none transition-all text-brown placeholder:text-brown-100/50"
                  placeholder="nom@exemple.fr"
                  required
                />
                <Mail
                  className="absolute left-3 top-3.5 text-brown-100/60"
                  size={18}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brown">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-beige-300 bg-cream/50 focus:border-peach focus:ring-2 focus:ring-peach-100 outline-none transition-all text-brown placeholder:text-brown-100/50"
                  placeholder="••••••••"
                  required
                />
                <Lock
                  className="absolute left-3 top-3.5 text-brown-100/60"
                  size={18}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-peach text-white font-bold rounded-xl shadow-warm hover:bg-peach-400 hover:shadow-warm-lg focus:ring-4 focus:ring-peach-100 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-base"
            >
              {loading ? "Connexion en cours..." : "Se connecter"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-beige-200/60 text-center text-sm text-brown-100">
            Pause Câlin – Application Sécurisée
          </div>
        </div>
      </div>
    </div>
  );
}
