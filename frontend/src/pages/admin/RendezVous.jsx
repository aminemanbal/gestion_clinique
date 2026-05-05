import { useEffect, useState } from 'react';
import { Search, Calendar, Filter } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const statusLabels = { confirme: 'Confirmé', annule: 'Annulé', en_attente: 'En attente', termine: 'Terminé' };
const statusClasses = { confirme: 'badge-confirme', annule: 'badge-annule', en_attente: 'badge-en_attente', termine: 'badge-termine' };

export default function AdminRendezVous() {
  const [rdvList, setRdvList] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatut, setFilterStatut] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchRdv = () => {
    api.get('/rendezvous/').then(({ data }) => setRdvList(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchRdv(); }, []);

  const changeStatut = async (id, statut) => {
    try {
      await api.patch(`/rendezvous/${id}/`, { statut });
      toast.success('Statut mis à jour!');
      fetchRdv();
    } catch { toast.error('Erreur de mise à jour.'); }
  };

  const filtered = rdvList.filter(r => {
    const matchSearch = `${r.patient_detail?.prenom} ${r.patient_detail?.nom} ${r.medecin_detail?.prenom} ${r.medecin_detail?.nom}`
      .toLowerCase().includes(search.toLowerCase());
    const matchStatut = !filterStatut || r.statut === filterStatut;
    return matchSearch && matchStatut;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Gestion des Rendez-vous</h1>
        <p className="text-gray-500 mt-1">{rdvList.length} rendez-vous au total</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input-field pl-9" placeholder="Rechercher par patient ou médecin..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select className="input-field pl-9 w-48" value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
            <option value="">Tous les statuts</option>
            {Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Patient', 'Médecin', 'Date', 'Heure', 'Motif', 'Statut', 'Action'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-gray-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} className="text-center text-gray-400 py-10">Aucun rendez-vous trouvé</td></tr>
                ) : filtered.map(r => (
                  <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium">{r.patient_detail?.prenom} {r.patient_detail?.nom}</td>
                    <td className="px-4 py-3 text-gray-600">Dr. {r.medecin_detail?.prenom} {r.medecin_detail?.nom}</td>
                    <td className="px-4 py-3 text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-gray-400" />
                        {r.date}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{r.heure?.slice(0, 5)}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-[150px] truncate">{r.motif || '–'}</td>
                    <td className="px-4 py-3">
                      <span className={statusClasses[r.statut] || 'badge-en_attente'}>
                        {statusLabels[r.statut] || r.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        value={r.statut}
                        onChange={e => changeStatut(r.id, e.target.value)}
                      >
                        {Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                    </td>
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
