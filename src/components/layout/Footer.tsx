import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-100 pt-12 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800">Pause Câlin</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Un lieu d&apos;éveil et de douceur pour accompagner les premiers pas de vos enfants.
                            Association loi 1901 agréée par la CAF.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800">Contact</h3>
                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <Phone size={16} className="text-teal-500" />
                                <span>05 00 00 00 00</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={16} className="text-teal-500" />
                                <span>contact@pause-calin.fr</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={16} className="text-teal-500" />
                                <span>Toulouse, France</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800">Horaires</h3>
                        <p className="text-sm text-gray-600 mb-2">Lundi - Vendredi</p>
                        <p className="font-semibold text-gray-800">08h00 - 18h30</p>
                        <p className="text-xs text-gray-400 mt-2">Fermé les week-ends et jours fériés</p>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} Pause Câlin - Tous droits réservés.
                </div>
            </div>
        </footer>
    );
}
