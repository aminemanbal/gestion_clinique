import { useEffect, useState } from 'react';
import { Search, FolderOpen, Plus, X, ChevronDown, ChevronUp } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function MedecinDossiers() {
  const [dossiers, setDossiers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [consultModal, setConsultModal] = useState(null);
  const [consultForm, setConsultForm] = useState({ diagnostic: '', notes: '' });
  const [saving, setSaving] = useState(false);

  const fetchDossiers = () => {
    api.get('/consultations/dossiers/').then(({ data }) => setDossiers(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchDossiers(); }, []);

  const handleAddConsultation = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post(`/consultations/dossiers/${consultModal}/consultations/`, consultForm);
      toast.success('Consultation ajoutée!');
      setConsultModal(null);
      setConsultForm({ diagnostic: '', notes: '' });
      fetchDossiers();
    } catch { toast.error('Erreur lors de l\'ajout.'); }
    finally { setSaving(false); }
  };

  const filtered = dossiers.filter(d =>
    d.patient_nom?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dossiers Médicaux</h1>
        <p className="text-gray-500 mt-1">{dossiers.length} dossier(s)</p>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input className="input-field pl-9" placeholder="Rechercher un patient..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600" />
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="card text-center text-gray-400 py-10">Aucun dossier trouvé</div>
          ) : filtered.map(d => (
            <div key={d.id} className="card">
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpanded(expanded === d.id ? null : d.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-700">
                    <FolderOpen size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{d.patient_nom}</h3>
                    <p className="text-sm text-gray-500">{d.consultations?.length || 0} consultation(s) · Créé le {d.date_creation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); setConsultModal(d.id); }}
                    className="btn-success text-sm flex items-center gap-1 py-1.5"
                  >
                    <Plus size={14} /> Consultation
                  </button>
                  {expanded === d.id ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                </div>
              </div>

              {expanded === d.id && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  {d.historique && (
                    <div className="mb-4 bg-blue-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-blue-700 mb-1">Historique médical</p>
                      <p className="text-sm text-gray-700">{d.historique}</p>
                    </div>
                  )}
                  <h4 className="font-semibold text-gray-800 mb-3">Consultations</h4>
                  {d.consultations?.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center py-4">Aucune consultation enregistrée</p>
                  ) : (
                    <div className="space-y-3">
                      {d.consultations.map(c => (
                        <div key={c.id} className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-900">{c.date}</span>
                            <span className="text-xs text-gray-500">Dr. {c.medecin_nom}</span>
                          </div>
                          {c.diagnostic && (
                            <div className="mb-2">
                              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">Diagnostic: </span>
                              <span className="text-sm text-gray-700">{c.diagnostic}</span>
                            </div>
                          )}
                          {c.notes && (
                            <div>
                              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Notes: </span>
                              <span className="text-sm text-gray-700">{c.notes}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Consultation Modal */}
      {consultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold text-gray-900">Nouvelle Consultation</h2>
              <button onClick={() => setConsultModal(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddConsultation} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Diagnostic</label>
                <textarea className="input-field h-24 resize-none" placeholder="Diagnostic médical..."
                  value={consultForm.diagnostic} onChange={e => setConsultForm({ ...consultForm, diagnostic: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea className="input-field h-24 resize-none" placeholder="Notes et observations..."
                  value={consultForm.notes} onChange={e => setConsultForm({ ...consultForm, notes: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setConsultModal(null)} className="btn-secondary flex-1">Annuler</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1">
                  {saving ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
