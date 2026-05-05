import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message envoyé! Nous vous répondrons dans les 24h.');
    setForm({ nom: '', email: '', sujet: '', message: '' });
  };

  return (
    <div>
      <Navbar />
      <div className="bg-gradient-to-r from-blue-700 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-blue-100 text-lg">Notre équipe est disponible pour répondre à toutes vos questions.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations de contact</h2>
            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Téléphone', val: '+212 522 00 11 22' },
                { icon: Mail, label: 'Email', val: 'contact@clinicpro.ma' },
                { icon: MapPin, label: 'Adresse', val: '12 Rue des Médecins, Casablanca 20000, Maroc' },
                { icon: Clock, label: 'Horaires', val: 'Lun–Sam: 8h–18h | Urgences 24h/24' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500">{label}</div>
                    <div className="text-gray-900 font-medium">{val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-2">Urgences médicales</h3>
              <p className="text-gray-600 text-sm">Pour toute urgence médicale, appelez le <strong>15</strong> (SAMU) ou le <strong>1021</strong> (Protection Civile).</p>
            </div>
          </div>

          {/* Form */}
          <div className="card shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Envoyer un message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                  <input className="input-field" placeholder="Votre nom" value={form.nom}
                    onChange={e => setForm({ ...form, nom: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="input-field" placeholder="Email" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input className="input-field" placeholder="Sujet de votre message" value={form.sujet}
                  onChange={e => setForm({ ...form, sujet: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea className="input-field h-32 resize-none" placeholder="Votre message..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
              </div>
              <button type="submit" className="btn-primary w-full py-2.5">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
