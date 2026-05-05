import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, Users, FolderOpen, LogOut, Menu, X, Heart } from 'lucide-react';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/medecin', icon: LayoutDashboard, label: 'Tableau de bord', end: true },
  { to: '/medecin/rendezvous', icon: Calendar, label: 'Mes Rendez-vous' },
  { to: '/medecin/patients', icon: Users, label: 'Patients' },
  { to: '/medecin/dossiers', icon: FolderOpen, label: 'Dossiers médicaux' },
];

export default function MedecinLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Déconnexion réussie');
    navigate('/login');
  };

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-teal-700">
        <Heart className="text-white" size={24} />
        <span className="text-white font-bold text-lg">ClinicPro</span>
      </div>
      <div className="px-4 py-4 border-b border-teal-700">
        <p className="text-teal-200 text-xs">Médecin</p>
        <p className="text-white font-semibold text-sm mt-1">Dr. {user?.prenom} {user?.nom}</p>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive ? 'bg-white text-teal-700' : 'text-teal-100 hover:bg-teal-700 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-teal-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-teal-100 hover:bg-teal-700 hover:text-white transition-all w-full"
        >
          <LogOut size={18} />
          Déconnexion
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="hidden lg:flex w-64 bg-teal-800 flex-col flex-shrink-0">
        <Sidebar />
      </aside>
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 bg-teal-800 h-full flex flex-col">
            <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 text-white">
              <X size={20} />
            </button>
            <Sidebar />
          </aside>
        </div>
      )}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between lg:justify-end">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500">
            <Menu size={22} />
          </button>
          <div className="text-sm text-gray-500">
            Dr. <span className="font-semibold text-gray-800">{user?.prenom} {user?.nom}</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
