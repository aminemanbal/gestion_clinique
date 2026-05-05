import { useEffect, useState } from 'react';
import { Search, User } from 'lucide-react';
import api from '../../api/axios';

export default function MedecinPatients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/patients/').then(({ data }) => setPatients(data)).finally(() => setLoading(false));
  }, []);

  const filtered = patients.filter(p =>
    `${p.user?.prenom} ${p.user?.nom} ${p.user?.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Liste des Patients</h1>
        <p className="text-gray-500 mt-1">{patients.length} patient(s)</p>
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-3 text-center text-gray-400 py-10">Aucun patient trouvé</div>
          ) : filtered.map(p => (
            <div key={p.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-blue-400 rounded-xl flex items-center justify-center text-white font-bold">
                  {p.user?.prenom?.[0]}{p.user?.nom?.[0]}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{p.user?.prenom} {p.user?.nom}</h3>
                  <p className="text-gray-500 text-sm">{p.user?.email}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-gray-600">
                {p.telephone && <div className="flex items-center gap-2"><User size={13} className="text-gray-400" /> {p.telephone}</div>}
                {p.date_naissance && <div>Né(e) le: <span className="font-medium">{p.date_naissance}</span></div>}
                {p.sexe && <div>Sexe: <span className="font-medium">{p.sexe === 'M' ? 'Masculin' : 'Féminin'}</span></div>}
                {p.adresse && <div>Adresse: <span className="font-medium">{p.adresse}</span></div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
