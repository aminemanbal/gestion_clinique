import { Link } from 'react-router-dom';
import { Heart, Shield, Clock, Users, Stethoscope, Calendar, ArrowRight, Phone, MapPin } from 'lucide-react';

const features = [
  { icon: Calendar, title: 'Prise de rendez-vous', desc: 'Prenez vos rendez-vous en ligne 24h/24 avec nos médecins spécialistes.' },
  { icon: Stethoscope, title: 'Suivi médical', desc: 'Accédez à votre dossier médical complet et à votre historique de consultations.' },
  { icon: Shield, title: 'Données sécurisées', desc: 'Vos informations médicales sont protégées et confidentielles.' },
  { icon: Clock, title: 'Disponible 24/7', desc: 'Notre plateforme est accessible à tout moment depuis n\'importe quel appareil.' },
];

const specialites = [
  { name: 'Cardiologie', icon: '❤️', desc: 'Maladies du cœur et des vaisseaux' },
  { name: 'Pédiatrie', icon: '👶', desc: 'Soins pour enfants et adolescents' },
  { name: 'Neurologie', icon: '🧠', desc: 'Système nerveux et cerveau' },
  { name: 'Dermatologie', icon: '🩺', desc: 'Maladies de la peau' },
  { name: 'Orthopédie', icon: '🦴', desc: 'Os, articulations et muscles' },
  { name: 'Ophtalmologie', icon: '👁️', desc: 'Yeux et vision' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-teal-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Heart size={16} className="text-red-300" />
                Votre santé, notre priorité
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                Gestion de clinique moderne & efficace
              </h1>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Plateforme complète pour gérer vos rendez-vous médicaux, accéder à vos dossiers
                et suivre votre parcours de santé en toute simplicité.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  Créer un compte gratuit
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/login"
                  className="border-2 border-white/60 hover:border-white text-white font-semibold px-6 py-3 rounded-xl transition-colors text-center"
                >
                  Se connecter
                </Link>
              </div>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { label: 'Patients', value: '500+', color: 'bg-white/20' },
                { label: 'Médecins', value: '50+', color: 'bg-white/10' },
                { label: 'Rendez-vous', value: '2000+', color: 'bg-white/10' },
                { label: 'Spécialités', value: '15+', color: 'bg-white/20' },
              ].map(({ label, value, color }) => (
                <div key={label} className={`${color} backdrop-blur rounded-2xl p-6 text-center`}>
                  <div className="text-3xl font-bold">{value}</div>
                  <div className="text-blue-100 text-sm mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Pourquoi choisir ClinicPro?</h2>
            <p className="text-gray-500 mt-3 text-lg">Une solution complète pour patients et professionnels de santé</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card hover:shadow-md transition-shadow text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialités */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Nos Spécialités</h2>
            <p className="text-gray-500 mt-3">Des experts dans chaque domaine médical</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialites.map(({ name, icon, desc }) => (
              <div key={name} className="flex items-center gap-4 p-5 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all cursor-pointer group">
                <div className="text-3xl">{icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-700">{name}</h3>
                  <p className="text-gray-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à prendre soin de votre santé?</h2>
          <p className="text-blue-200 mb-8 text-lg">Inscrivez-vous gratuitement et prenez votre premier rendez-vous en quelques clics.</p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Commencer maintenant
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="text-blue-400" size={20} />
                <span className="text-white font-bold text-lg">ClinicPro</span>
              </div>
              <p className="text-sm leading-relaxed">Plateforme de gestion de clinique moderne, sécurisée et efficace.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Navigation</h4>
              <ul className="space-y-2 text-sm">
                {['Accueil', 'Services', 'À propos', 'Contact'].map(l => (
                  <li key={l}><Link to="/" className="hover:text-white transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Phone size={14} /> +212 522 00 11 22</li>
                <li className="flex items-center gap-2"><MapPin size={14} /> Casablanca, Maroc</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            © 2026 ClinicPro. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
