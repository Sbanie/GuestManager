import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './components/LandingPage';
import RSVPForm from './components/RSVPForm';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import RSVPList from './components/RSVPList';
import TableManagement from './components/TableManagement';
import CheckIn from './components/CheckIn';

function AppContent() {
  const { user, loading } = useAuth();
  const [view, setView] = useState<'landing' | 'rsvp' | 'admin'>('landing');
  const [adminPage, setAdminPage] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (view === 'landing' && !user) {
    return (
      <LandingPage
        onRSVPClick={() => setView('rsvp')}
        onAdminClick={() => setView('admin')}
      />
    );
  }

  if (view === 'rsvp' && !user) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <button
            onClick={() => setView('landing')}
            className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            &larr; Back to Events
          </button>
          <RSVPForm />
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <Layout currentPage={adminPage} onNavigate={setAdminPage}>
      {adminPage === 'dashboard' && <Dashboard />}
      {adminPage === 'rsvps' && <RSVPList />}
      {adminPage === 'tables' && <TableManagement />}
      {adminPage === 'checkin' && <CheckIn />}
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
