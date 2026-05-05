import { useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2, X, UserPlus } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const emptyForm = { prenom: '', nom: '', email: '', password: '', telephone: '', date_naissance: '', sexe: '', adresse: '' };

export default function AdminPatients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchPatients = () => {
    api.get('/patients/').then(({ data }) => setPatients(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchPatients(); }, []);

  const openCreate = () => { setEditItem(null); setForm(emptyForm); setModal(true); };
  const openEdit = (p) => {
    setEditItem(p);
    setForm({
      prenom: p.user?.prenom || '',
      nom: p.user?.nom || '',
      email: p.user?.email || '',
      password: '',
      telephone: p.telephone || '',
      date_naissance: p.date_naissance || '',
      sexe: p.sexe || '',
      adresse: p.adresse || '',
    });
    setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await api.patch(`/patients/${editItem.id}/`, form);
        toast.success('Patient modifié!');
      } else {
        await api.post('/patients/', form);
        toast.success('Patient ajouté!');
      }
      setModal(false);
      fetchPatients();
    } catch (err) {
      const errors = err.response?.data;
      if (errors) Object.values(errors).flat().forEach(m => toast.error(m));
      else toast.error('Une erreur est survenue.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce patient?')) return;
    try {
      await api.delete(`/patients/${id}/`);
      toast.success('Patient supprimé.');
      fetchPatients();
    } catch { toast.error('Erreur lors de la suppression.'); }
  };

  const filtered = patients.filter(p =>
    `${p.user?.prenom} ${p.user?.nom} ${p.user?.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Patients</h1>
          <p className="text-gray-500 mt-1">{patients.length} patient(s) enregistré(s)</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Ajouter un patient
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input className="input-field pl-9" placeholder="Rechercher un patient..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Table */}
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
                  {['Nom complet', 'Email', 'Téléphone', 'Date de naissance', 'Sexe', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-gray-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6} className="text-center text-gray-400 py-10">Aucun patient trouvé</td></tr>
                ) : filtered.map(p => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {p.user?.prenom} {p.user?.nom}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{p.user?.email}</td>
                    <td className="px-4 py-3 text-gray-600">{p.telephone || '–'}</td>
                    <td className="px-4 py-3 text-gray-600">{p.date_naissance || '–'}</td>
                    <td className="px-4 py-3 text-gray-600">{p.sexe === 'M' ? 'Masculin' : p.sexe === 'F' ? 'Féminin' : '–'}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)} className="text-blue-500 hover:text-blue-700 p-1 rounded hover:bg-blue-50">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <UserPlus size={20} className="text-blue-600" />
                {editItem ? 'Modifier le patient' : 'Ajouter un patient'}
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                  <input className="input-field" value={form.telephone} onChange={e => setForm({ ...form, telephone: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
                  <input type="date" className="input-field" value={form.date_naissance} onChange={e => setForm({ ...form, date_naissance: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sexe</label>
                  <select className="input-field" value={form.sexe} onChange={e => setForm({ ...form, sexe: e.target.value })}>
                    <option value="">-- Sélectionner --</option>
                    <option value="M">Masculin</option>
                    <option value="F">Féminin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                  <input className="input-field" value={form.adresse} onChange={e => setForm({ ...form, adresse: e.target.value })} />
                </div>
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
