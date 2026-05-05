import { useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2, X, Stethoscope } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const emptyForm = { prenom: '', nom: '', email: '', password: '', specialite: '', telephone: '' };

export default function AdminMedecins() {
  const [medecins, setMedecins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchMedecins = () => {
    api.get('/medecins/').then(({ data }) => setMedecins(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchMedecins(); }, []);

  const openCreate = () => { setEditItem(null); setForm(emptyForm); setModal(true); };
  const openEdit = (m) => {
    setEditItem(m);
    setForm({ prenom: m.user?.prenom || '', nom: m.user?.nom || '', email: m.user?.email || '', password: '', specialite: m.specialite || '', telephone: m.telephone || '' });
    setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await api.patch(`/medecins/${editItem.id}/`, form);
        toast.success('Médecin modifié!');
      } else {
        await api.post('/medecins/', form);
        toast.success('Médecin ajouté!');
      }
      setModal(false);
      fetchMedecins();
    } catch (err) {
      const errors = err.response?.data;
      if (errors) Object.values(errors).flat().forEach(m => toast.error(m));
      else toast.error('Une erreur est survenue.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce médecin?')) return;
    try {
      await api.delete(`/medecins/${id}/`);
      toast.success('Médecin supprimé.');
      fetchMedecins();
    } catch { toast.error('Erreur lors de la suppression.'); }
  };

  const filtered = medecins.filter(m =>
    `${m.user?.prenom} ${m.user?.nom} ${m.specialite}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Médecins</h1>
          <p className="text-gray-500 mt-1">{medecins.length} médecin(s) enregistré(s)</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Ajouter un médecin
        </button>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input className="input-field pl-9" placeholder="Rechercher un médecin..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? (
          <div className="col-span-3 flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="col-span-3 text-center text-gray-400 py-10">Aucun médecin trouvé</div>
        ) : filtered.map(m => (
          <div key={m.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-blue-400 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {m.user?.prenom?.[0]}{m.user?.nom?.[0]}
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(m)} className="text-blue-500 hover:text-blue-700 p-1.5 rounded hover:bg-blue-50">
                  <Pencil size={14} />
                </button>
                <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:text-red-700 p-1.5 rounded hover:bg-red-50">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <h3 className="font-bold text-gray-900">Dr. {m.user?.prenom} {m.user?.nom}</h3>
            <p className="text-teal-600 text-sm font-medium mt-1">{m.specialite}</p>
            <p className="text-gray-500 text-sm mt-1">{m.user?.email}</p>
            {m.telephone && <p className="text-gray-500 text-sm">{m.telephone}</p>}
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Stethoscope size={20} className="text-teal-600" />
                {editItem ? 'Modifier le médecin' : 'Ajouter un médecin'}
              </h2>
              <button onClick={() => setModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                  <input className="input-field" value={form.prenom} onChange={e => setForm({ ...form, prenom: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                  <input className="input-field" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input type="email" className="input-field" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required={!editItem} />
              </div>
              {!editItem && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe *</label>
                  <input type="password" className="input-field" placeholder="Min. 6 caractères" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Spécialité *</label>
                <input className="input-field" placeholder="ex: Cardiologie" value={form.specialite} onChange={e => setForm({ ...form, specialite: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                <input className="input-field" value={form.telephone} onChange={e => setForm({ ...form, telephone: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Annuler</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1">
                  {saving ? 'Enregistrement...' : editItem ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
