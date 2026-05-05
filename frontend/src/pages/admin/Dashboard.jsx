import { useEffect, useState } from 'react';
import { Users, Stethoscope, Calendar, TrendingUp } from 'lucide-react';
import api from '../../api/axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ patients: 0, medecins: 0, rendezvous: 0 });
  const [rdvRecents, setRdvRecents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/patients/'),
      api.get('/medecins/'),
      api.get('/rendezvous/'),
    ]).then(([pRes, mRes, rRes]) => {
      setStats({
        patients: pRes.data.length,
        medecins: mRes.data.length,
        rendezvous: rRes.data.length,
      });
      setRdvRecents(rRes.data.slice(0, 5));
    }).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Patients', value: stats.patients, icon: Users, color: 'bg-blue-500', light: 'bg-blue-50 text-blue-700' },
    { label: 'Médecins', value: stats.medecins, icon: Stethoscope, color: 'bg-teal-500', light: 'bg-teal-50 text-teal-700' },
    { label: 'Rendez-vous', value: stats.rendezvous, icon: Calendar, color: 'bg-indigo-500', light: 'bg-indigo-50 text-indigo-700' },
    { label: 'Ce mois', value: rdvRecents.length, icon: TrendingUp, color: 'bg-orange-500', light: 'bg-orange-50 text-orange-700' },
  ];

  const statusBadge = (s) => {
    const map = { confirme: 'badge-confirme', annule: 'badge-annule', en_attente: 'badge-en_attente', termine: 'badge-termine' };
    const labels = { confirme: 'Confirmé', annule: 'Annulé', en_attente: 'En attente', termine: 'Terminé' };
    return <span className={map[s] || 'badge-en_attente'}>{labels[s] || s}</span>;
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble de la clinique</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map(({ label, value, icon: Icon, color, light }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className={`${color} rounded-xl p-3 text-white`}>
              <Icon size={22} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent RDV */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Derniers Rendez-vous</h2>
        {rdvRecents.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">Aucun rendez-vous enregistré</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Patient</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Médecin</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Date</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Heure</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {rdvRecents.map(rdv => (
                  <tr key={rdv.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium">
                      {rdv.patient_detail?.prenom} {rdv.patient_detail?.nom}
                    </td>
                    <td className="py-3 px-2 text-gray-600">
                      Dr. {rdv.medecin_detail?.prenom} {rdv.medecin_detail?.nom}
                    </td>
                    <td className="py-3 px-2 text-gray-600">{rdv.date}</td>
                    <td className="py-3 px-2 text-gray-600">{rdv.heure?.slice(0, 5)}</td>
                    <td className="py-3 px-2">{statusBadge(rdv.statut)}</td>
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
