import { useEffect, useState } from 'react';
import { Calendar, Users, CheckCircle, Clock } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function MedecinDashboard() {
  const { user } = useAuth();
  const [rdv, setRdv] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/rendezvous/').then(({ data }) => setRdv(data)).finally(() => setLoading(false));
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const rdvToday = rdv.filter(r => r.date === today);
  const rdvConfirme = rdv.filter(r => r.statut === 'confirme');
  const rdvEnAttente = rdv.filter(r => r.statut === 'en_attente');
  const patients = [...new Set(rdv.map(r => r.patient))];

  const stats = [
    { label: 'RDV aujourd\'hui', value: rdvToday.length, icon: Calendar, color: 'bg-blue-500' },
    { label: 'Patients suivis', value: patients.length, icon: Users, color: 'bg-teal-500' },
    { label: 'Confirmés', value: rdvConfirme.length, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'En attente', value: rdvEnAttente.length, icon: Clock, color: 'bg-orange-500' },
  ];

  const statusClasses = { confirme: 'badge-confirme', annule: 'badge-annule', en_attente: 'badge-en_attente', termine: 'badge-termine' };
  const statusLabels = { confirme: 'Confirmé', annule: 'Annulé', en_attente: 'En attente', termine: 'Terminé' };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bonjour, Dr. {user?.prenom} {user?.nom}</h1>
        <p className="text-gray-500 mt-1">Voici un aperçu de votre activité</p>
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

      {/* Today's appointments */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Rendez-vous du jour</h2>
        {rdvToday.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">Aucun rendez-vous aujourd'hui</p>
        ) : (
          <div className="space-y-3">
            {rdvToday.map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-700 font-bold text-sm">
                    {r.patient_detail?.prenom?.[0]}{r.patient_detail?.nom?.[0]}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{r.patient_detail?.prenom} {r.patient_detail?.nom}</div>
                    <div className="text-sm text-gray-500">{r.motif || 'Consultation générale'}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{r.heure?.slice(0, 5)}</div>
                  <span className={statusClasses[r.statut] || 'badge-en_attente'}>{statusLabels[r.statut]}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upcoming */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Prochains rendez-vous</h2>
        {rdv.filter(r => r.date > today).length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">Aucun rendez-vous à venir</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 px-2 text-gray-500 font-medium">Patient</th>
                  <th className="text-left py-2 px-2 text-gray-500 font-medium">Date</th>
                  <th className="text-left py-2 px-2 text-gray-500 font-medium">Heure</th>
                  <th className="text-left py-2 px-2 text-gray-500 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {rdv.filter(r => r.date > today).slice(0, 5).map(r => (
                  <tr key={r.id} className="border-b border-gray-50">
                    <td className="py-2 px-2 font-medium">{r.patient_detail?.prenom} {r.patient_detail?.nom}</td>
                    <td className="py-2 px-2 text-gray-600">{r.date}</td>
                    <td className="py-2 px-2 text-gray-600">{r.heure?.slice(0, 5)}</td>
                    <td className="py-2 px-2"><span className={statusClasses[r.statut]}>{statusLabels[r.statut]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
