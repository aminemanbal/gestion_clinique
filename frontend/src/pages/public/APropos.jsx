import Navbar from '../../components/Navbar';
import { Heart, Award, Users, Clock } from 'lucide-react';

const team = [
  { nom: 'Dr. Karim Benali', role: 'Cardiologue - Chef de service', exp: '15 ans d\'expérience' },
  { nom: 'Dr. Sara Boudiaf', role: 'Pédiatre', exp: '10 ans d\'expérience' },
  { nom: 'Dr. Omar Ziani', role: 'Neurologue', exp: '12 ans d\'expérience' },
];

export default function APropos() {
  return (
    <div>
      <Navbar />
      <div className="bg-gradient-to-r from-blue-700 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">À Propos de ClinicPro</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Une clinique moderne au service de votre santé depuis plus de 10 ans.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              ClinicPro est née de la volonté de moderniser la gestion des soins de santé au Maroc.
              Notre plateforme numérique facilite l'accès aux soins médicaux de qualité pour tous les patients.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Nous croyons que la technologie doit être au service de la santé. C'est pourquoi nous
              avons développé une solution complète qui simplifie la prise de rendez-vous, le suivi
              médical et la gestion des dossiers patients.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, label: 'Certifiée', val: 'ISO 27001' },
                { icon: Users, label: 'Patients', val: '500+' },
                { icon: Heart, label: 'Médecins', val: '50+' },
                { icon: Clock, label: 'Disponible', val: '24h/7j' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
                  <Icon className="text-blue-600 flex-shrink-0" size={20} />
                  <div>
                    <div className="font-bold text-gray-900">{val}</div>
                    <div className="text-xs text-gray-500">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl p-8 text-center">
            <Heart className="text-blue-600 mx-auto mb-4" size={60} />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Votre santé, notre engagement</h3>
            <p className="text-gray-600">
              Nous mettons tout en œuvre pour vous offrir la meilleure expérience de soins médicaux.
            </p>
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Notre Équipe Médicale</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {team.map(({ nom, role, exp }) => (
              <div key={nom} className="card text-center hover:shadow-md transition-shadow">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{nom.split(' ')[1][0]}</span>
                </div>
                <h3 className="font-bold text-gray-900">{nom}</h3>
                <p className="text-blue-600 text-sm font-medium mt-1">{role}</p>
                <p className="text-gray-400 text-xs mt-1">{exp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
