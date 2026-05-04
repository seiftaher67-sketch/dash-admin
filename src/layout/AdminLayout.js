import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

function AdminLayout({ activePage, onPageChange, children }) {
  const [expanded, setExpanded] = useState(false);
  const isOwnersPage = activePage === 'owners' || activePage === 'tenants' || activePage === 'bookings' || activePage === 'payments' || activePage === 'messages' || activePage === 'profile';
  const sidebarWidth = expanded ? 330 : isOwnersPage ? 150 : 96;

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Topbar sidebarWidth={sidebarWidth} isOwnersPage={isOwnersPage} isProfilePage={activePage === 'profile'} />
      <Sidebar activePage={activePage} onChange={onPageChange} expanded={expanded} setExpanded={setExpanded} />
      <main className={`${isOwnersPage ? 'pt-[96px]' : 'pt-[162px]'} transition-all duration-300`} style={{ marginRight: sidebarWidth }}>
        <div className={isOwnersPage ? 'px-[76px] pb-24' : 'px-[82px] pb-24'}>{children}</div>
      </main>
    </div>
  );
}

export default AdminLayout;
