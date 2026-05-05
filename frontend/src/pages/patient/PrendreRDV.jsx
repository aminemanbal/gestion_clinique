import { useEffect, useState } from 'react';
import { Calendar, Clock, User, FileText } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function PrendreRDV() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [medecins, setMedecins] = useState([]);
  const [form, setForm] = useState({ medecin: '', date: '', heure: '', motif: '' });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    api.get('/medecins/').then(({ data }) => setMedecins(data));
  }, []);

  const selectedMedecin = medecins.find(m => m.user?.id === parseInt(form.medecin));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/rendezvous/', {
        medecin: parseInt(form.medecin),
        date: form.date,
        heure: form.heure,
        motif: form.motif,
      });
      toast.success('Rendez-vous pris avec succès!');
      navigate('/patient/mes-rdv');
    } catch (err) {
      const errors = err.response?.data;
      if (errors) Object.values(errors).flat().forEach(m => toast.error(m));
      else toast.error('Erreur lors de la prise de rendez-vous.');
    } finally {
      setLoading(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Prendre un Rendez-vous</h1>
        <p className="text-gray-500 mt-1">Réservez une consultation avec un médecin</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Step 1 - Choose doctor */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <User size={16} className="text-indigo-600" /> Choisir un médecin *
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {medecins.map(m => (
                <div
                  key={m.id}
                  onClick={() => setForm({ ...form, medecin: String(m.user?.id) })}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    form.medecin === String(m.user?.id)
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-100 hover:border-indigo-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                      {m.user?.prenom?.[0]}{m.user?.nom?.[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Dr. {m.user?.prenom} {m.user?.nom}</div>
                      <div className="text-indigo-600 text-xs">{m.specialite}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <Calendar size={15} className="text-indigo-600" /> Date *
              </label>
              <input
                type="date"
                className="input-field"
                min={minDate}
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
                <Clock size={15} className="text-indigo-600" /> Heure *
              </label>
              <select className="input-field" value={form.heure} onChange={e => setForm({ ...form, heure: e.target.value })} required>
                <option value="">-- Choisir --</option>
                {['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
                  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'].map(h => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Motif */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
              <FileText size={15} className="text-indigo-600" /> Motif de la consultation
            </label>
            <textarea
              className="input-field h-24 resize-none"
              placeholder="Décrivez brièvement le motif de votre consultation..."
              value={form.motif}
              onChange={e => setForm({ ...form, motif: e.target.value })}
            />
          </div>

          {/* Summary */}
          {selectedMedecin && form.date && form.heure && (
            <div className="bg-indigo-50 rounded-xl p-4 text-sm">
              <h3 className="font-semibold text-indigo-900 mb-2">Récapitulatif</h3>
              <div className="space-y-1 text-indigo-800">
                <div>Médecin: <strong>Dr. {selectedMedecin.user?.prenom} {selectedMedecin.user?.nom}</strong> ({selectedMedecin.specialite})</div>
                <div>Date: <strong>{form.date}</strong> à <strong>{form.heure}</strong></div>
                {form.motif && <div>Motif: <strong>{form.motif}</strong></div>}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !form.medecin || !form.date || !form.heure}
            className="btn-primary w-full py-2.5"
          >
            {loading ? 'Réservation...' : 'Confirmer le rendez-vous'}
          </button>
        </form>
      </div>
    </div>
  );
}
