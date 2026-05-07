import { iconFor } from '../components/Icon';
import { menuItems } from '../data/dashboardData';

const menuLabels = {
  dashboard: 'الرئيسية',
  properties: 'العقارات',
  owners: 'الملاك',
  tenants: 'المستأجرين',
  bookings: 'الحجوزات',
  payments: 'المدفوعات',
  messages: 'الرسائل',
};

function Sidebar({ activePage, onChange, expanded, setExpanded }) {
  const isListingPage = activePage === 'properties' || activePage === 'owners' || activePage === 'tenants' || activePage === 'bookings' || activePage === 'payments' || activePage === 'messages' || activePage === 'profile';
  const iconOnlyListing = activePage === 'messages';
  const collapsedWidth = iconOnlyListing ? 'w-[150px]' : isListingPage ? 'w-[240px]' : 'w-[96px]';

  return (
    <aside className={`admin-sidebar fixed bottom-0 right-0 top-0 z-30 border-l border-[#e5e7eb] bg-white transition-all duration-300 ${expanded ? 'w-[330px]' : collapsedWidth}`}>
      <div className="flex h-full flex-col items-center py-7">
        <img src="/image/logo.png" alt="KeyDar" className={`${isListingPage && !expanded ? 'mb-12 h-[92px]' : 'mb-10 h-[92px]'} w-auto object-contain`} />
        <nav className={`admin-sidebar-nav flex w-full flex-1 flex-col ${isListingPage && !expanded ? iconOnlyListing ? 'gap-[38px] px-0' : 'gap-4 px-5' : 'gap-4 px-4'}`}>
          {menuItems.map((item) => {
            const active = item.id === activePage;
            const label = menuLabels[item.id] || item.label;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange(item.id)}
                className={`flex items-center justify-end gap-5 px-6 text-[21px] font-extrabold transition ${
                  active ? 'bg-[#075bbf] text-white' : 'text-[#111111] hover:bg-[#f4f7fb]'
                } ${expanded ? 'h-[68px] rounded-[14px]' : iconOnlyListing ? 'mx-auto h-[62px] w-[62px] justify-center rounded-[8px] px-0' : isListingPage ? 'h-[58px] rounded-[8px] px-6' : 'h-[68px] justify-center rounded-[8px] px-0'}`}
                title={label}
              >
                {expanded || (isListingPage && !iconOnlyListing) ? <span>{label}</span> : null}
                <span>{iconFor(item.icon, iconOnlyListing && !expanded ? 'h-8 w-8' : 'h-6 w-6')}</span>
              </button>
            );
          })}
        </nav>
        <div className={`mt-auto flex w-full items-center gap-4 px-5 ${expanded ? 'justify-start' : 'justify-center'}`}>
          <button type="button" onClick={() => onChange('profile')} className="rounded-full" title="الملف الشخصي">
            <img src="/image/32.jpg" alt="Admin" className={`${iconOnlyListing && !expanded ? 'h-[72px] w-[72px]' : isListingPage && !expanded ? 'h-[58px] w-[58px]' : 'h-[62px] w-[62px]'} rounded-full object-cover ${activePage === 'profile' ? 'ring-4 ring-[#075bbf]' : ''}`} />
          </button>
          {expanded || (isListingPage && !iconOnlyListing) ? (
            <div className="text-right">
              <p className="text-[21px] font-bold">فيصل الحربي</p>
              <p className="text-[15px] text-[#8d8d8d]">Admin</p>
            </div>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="admin-sidebar-toggle absolute left-[-30px] top-[305px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white text-[34px] shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
      >
        ‹
      </button>
    </aside>
  );
}

export default Sidebar;
