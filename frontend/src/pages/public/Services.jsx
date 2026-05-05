import Navbar from '../../components/Navbar';

const services = [
  { icon: '🫀', name: 'Cardiologie', desc: 'Diagnostic et traitement des maladies cardiaques et vasculaires. Électrocardiogramme, échocardiographie et suivi.', disponible: true },
  { icon: '🧠', name: 'Neurologie', desc: 'Prise en charge des troubles du système nerveux : migraines, épilepsie, AVC et maladies neurodégénératives.', disponible: true },
  { icon: '👶', name: 'Pédiatrie', desc: 'Soins médicaux dédiés aux enfants de la naissance à l\'adolescence. Vaccinations et suivi de croissance.', disponible: true },
  { icon: '🦷', name: 'Dentisterie', desc: 'Soins dentaires complets : nettoyage, plombages, extraction et orthodontie.', disponible: true },
  { icon: '👁️', name: 'Ophtalmologie', desc: 'Examen de la vue, prescription de lunettes et traitement des maladies oculaires.', disponible: true },
  { icon: '🦴', name: 'Orthopédie', desc: 'Traitement des troubles musculo-squelettiques, fractures, arthrose et rééducation.', disponible: false },
  { icon: '🩺', name: 'Dermatologie', desc: 'Diagnostic et traitement des maladies de la peau, acné, eczéma, psoriasis et allergies cutanées.', disponible: true },
  { icon: '🔬', name: 'Médecine interne', desc: 'Prise en charge globale des maladies chroniques, diabète, hypertension et maladies auto-immunes.', disponible: true },
];

export default function Services() {
  return (
    <div>
      <Navbar />
      <div className="bg-gradient-to-r from-blue-700 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Nos Services Médicaux</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Une équipe pluridisciplinaire de professionnels de santé à votre service pour tous vos besoins médicaux.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map(({ icon, name, desc, disponible }) => (
            <div key={name} className="card hover:shadow-md transition-all group">
              <div className="text-4xl mb-4">{icon}</div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full ${disponible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {disponible ? 'Disponible' : 'Bientôt'}
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
