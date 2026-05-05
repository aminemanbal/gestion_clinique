import { useEffect, useState } from 'react';
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const statusClasses = { confirme: 'badge-confirme', annule: 'badge-annule', en_attente: 'badge-en_attente', termine: 'badge-termine' };
const statusLabels = { confirme: 'Confirmé', annule: 'Annulé', en_attente: 'En attente', termine: 'Terminé' };

export default function PatientDashboard() {
  const { user } = useAuth();
  const [rdv, setRdv] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/rendezvous/').then(({ data }) => setRdv(data)).finally(() => setLoading(false));
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const prochains = rdv.filter(r => r.date >= today && r.statut !== 'annule');
  const confirmes = rdv.filter(r => r.statut === 'confirme');
  const enAttente = rdv.filter(r => r.statut === 'en_attente');

  const stats = [
    { label: 'Total RDV', value: rdv.length, icon: Calendar, color: 'bg-indigo-500' },
    { label: 'Confirmés', value: confirmes.length, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'En attente', value: enAttente.length, icon: Clock, color: 'bg-orange-500' },
    { label: 'À venir', value: prochains.length, icon: Calendar, color: 'bg-blue-500' },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bonjour, {user?.prenom}!</h1>
        <p className="text-gray-500 mt-1">Voici votre espace patient</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className={`${color} rounded-xl p-3 text-white`}><Icon size={22} /></div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick action */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-2xl p-6 text-white">
        <h2 className="text-lg font-bold mb-2">Prendre un rendez-vous</h2>
        <p className="text-indigo-100 text-sm mb-4">Consultez nos médecins spécialistes disponibles.</p>
        <Link to="/patient/prendre-rdv" className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold text-sm px-4 py-2 rounded-lg inline-block transition-colors">
          Réserver maintenant
        </Link>
      </div>

      {/* Upcoming RDV */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Mes prochains rendez-vous</h2>
        {prochains.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="mx-auto text-gray-300 mb-3" size={40} />
            <p className="text-gray-400">Aucun rendez-vous à venir</p>
            <Link to="/patient/prendre-rdv" className="text-indigo-600 hover:underline text-sm mt-2 inline-block">
              Prendre un rendez-vous
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {prochains.slice(0, 4).map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-medium text-gray-900">
                    Dr. {r.medecin_detail?.prenom} {r.medecin_detail?.nom}
                  </div>
                  <div className="text-sm text-gray-500">{r.motif || 'Consultation'}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{r.date}</div>
                  <div className="text-sm text-gray-500">{r.heure?.slice(0, 5)}</div>
                  <span className={statusClasses[r.statut]}>{statusLabels[r.statut]}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
