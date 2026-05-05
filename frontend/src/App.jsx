import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import MedecinLayout from './layouts/MedecinLayout';
import PatientLayout from './layouts/PatientLayout';

// Public pages
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import Services from './pages/public/Services';
import APropos from './pages/public/APropos';
import Contact from './pages/public/Contact';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminPatients from './pages/admin/Patients';
import AdminMedecins from './pages/admin/Medecins';
import AdminRendezVous from './pages/admin/RendezVous';

// Medecin pages
import MedecinDashboard from './pages/medecin/Dashboard';
import MedecinRendezVous from './pages/medecin/RendezVous';
import MedecinPatients from './pages/medecin/Patients';
import MedecinDossiers from './pages/medecin/DossiersMedicaux';

// Patient pages
import PatientDashboard from './pages/patient/Dashboard';
import PrendreRDV from './pages/patient/PrendreRDV';
import MesRendezVous from './pages/patient/MesRendezVous';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="patients" element={<AdminPatients />} />
            <Route path="medecins" element={<AdminMedecins />} />
            <Route path="rendezvous" element={<AdminRendezVous />} />
          </Route>

          {/* Medecin */}
          <Route path="/medecin" element={<ProtectedRoute role="medecin"><MedecinLayout /></ProtectedRoute>}>
            <Route index element={<MedecinDashboard />} />
            <Route path="rendezvous" element={<MedecinRendezVous />} />
            <Route path="patients" element={<MedecinPatients />} />
            <Route path="dossiers" element={<MedecinDossiers />} />
          </Route>

          {/* Patient */}
          <Route path="/patient" element={<ProtectedRoute role="patient"><PatientLayout /></ProtectedRoute>}>
            <Route index element={<PatientDashboard />} />
            <Route path="prendre-rdv" element={<PrendreRDV />} />
            <Route path="mes-rdv" element={<MesRendezVous />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
