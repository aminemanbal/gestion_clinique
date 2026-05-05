import { useEffect, useState } from 'react';
import { Calendar, Clock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const statusClasses = { confirme: 'badge-confirme', annule: 'badge-annule', en_attente: 'badge-en_attente', termine: 'badge-termine' };
const statusLabels = { confirme: 'Confirmé', annule: 'Annulé', en_attente: 'En attente', termine: 'Terminé' };

export default function MesRendezVous() {
  const [rdvList, setRdvList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchRdv = () => {
    api.get('/rendezvous/').then(({ data }) => setRdvList(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchRdv(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Annuler ce rendez-vous?')) return;
    try {
      await api.patch(`/rendezvous/${id}/`, { statut: 'annule' });
      toast.success('Rendez-vous annulé.');
      fetchRdv();
    } catch { toast.error('Impossible d\'annuler ce rendez-vous.'); }
  };

  const today = new Date().toISOString().split('T')[0];

  const filtered = rdvList.filter(r => {
    if (filter === 'upcoming') return r.date >= today && r.statut !== 'annule';
    if (filter === 'past') return r.date < today;
    if (filter === 'annule') return r.statut === 'annule';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes Rendez-vous</h1>
          <p className="text-gray-500 mt-1">{rdvList.length} rendez-vous au total</p>
        </div>
        <Link to="/patient/prendre-rdv" className="btn-primary flex items-center gap-2 text-sm">
          <Calendar size={15} /> Nouveau RDV
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'all', label: 'Tous' },
          { key: 'upcoming', label: 'À venir' },
          { key: 'past', label: 'Passés' },
          { key: 'annule', label: 'Annulés' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === key ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-12">
          <Calendar className="mx-auto text-gray-300 mb-3" size={48} />
          <p className="text-gray-400 mb-4">Aucun rendez-vous trouvé</p>
          <Link to="/patient/prendre-rdv" className="btn-primary inline-block text-sm">
            Prendre un rendez-vous
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(r => (
            <div key={r.id} className={`card flex items-center justify-between gap-4 ${r.statut === 'annule' ? 'opacity-60' : ''}`}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-xl flex items-center justify-center text-white font-bold">
                  {r.medecin_detail?.prenom?.[0]}{r.medecin_detail?.nom?.[0]}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Dr. {r.medecin_detail?.prenom} {r.medecin_detail?.nom}
                  </h3>
                  <p className="text-gray-500 text-sm">{r.motif || 'Consultation générale'}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar size={12} /> {r.date}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock size={12} /> {r.heure?.slice(0, 5)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={statusClasses[r.statut]}>{statusLabels[r.statut]}</span>
                {r.statut === 'en_attente' && r.date >= today && (
                  <button
                    onClick={() => handleCancel(r.id)}
                    className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    title="Annuler"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
