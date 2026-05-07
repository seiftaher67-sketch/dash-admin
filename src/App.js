import { useState } from 'react';
import AdminLayout from './layout/AdminLayout';
import AuthModal from './components/AuthModal';
import BookingsPage from './pages/BookingsPage';
import DashboardPage from './pages/DashboardPage';
import MessagesPage from './pages/MessagesPage';
import OwnersPage from './pages/OwnersPage';
import PaymentsPage from './pages/PaymentsPage';
import ProfilePage from './pages/ProfilePage';
import PropertiesPage from './pages/PropertiesPage';
import TenantsPage from './pages/TenantsPage';

function App() {
  const [page, setPage] = useState('dashboard');
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <AdminLayout activePage={page} onPageChange={setPage} onLoginClick={() => setShowAuth(true)}>
        {page === 'owners' ? (
          <OwnersPage />
        ) : page === 'tenants' ? (
          <TenantsPage />
        ) : page === 'bookings' ? (
          <BookingsPage />
        ) : page === 'payments' ? (
          <PaymentsPage />
        ) : page === 'messages' ? (
          <MessagesPage />
        ) : page === 'profile' ? (
          <ProfilePage />
        ) : page === 'properties' ? (
          <PropertiesPage />
        ) : (
          <DashboardPage goProperties={() => setPage('properties')} />
        )}
      </AdminLayout>
      {showAuth ? <AuthModal onClose={() => setShowAuth(false)} /> : null}
    </>
  );
}

export default App;
