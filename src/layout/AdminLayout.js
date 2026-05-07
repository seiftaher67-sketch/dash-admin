import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

function AdminLayout({ activePage, onPageChange, onLoginClick, children }) {
  const [expanded, setExpanded] = useState(false);
  const isOwnersPage = activePage === 'properties' || activePage === 'owners' || activePage === 'tenants' || activePage === 'bookings' || activePage === 'payments' || activePage === 'messages' || activePage === 'profile';
  const sidebarWidth = expanded ? 330 : activePage === 'messages' ? 150 : isOwnersPage ? 240 : 96;

  return (
    <div className="admin-layout min-h-screen bg-white" dir="rtl">
      <Topbar sidebarWidth={sidebarWidth} isOwnersPage={isOwnersPage} isProfilePage={activePage === 'profile'} onLoginClick={onLoginClick} />
      <Sidebar activePage={activePage} onChange={onPageChange} expanded={expanded} setExpanded={setExpanded} />
      <main className={`admin-main ${isOwnersPage ? 'pt-[96px]' : 'pt-[162px]'} transition-all duration-300`} style={{ marginRight: sidebarWidth }}>
        <div className={`admin-content-shell ${isOwnersPage ? 'px-[76px] pb-24' : 'px-[82px] pb-24'}`}>{children}</div>
      </main>
    </div>
  );
}

export default AdminLayout;
