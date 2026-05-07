import { iconFor } from '../components/Icon';

function Topbar({ sidebarWidth, isOwnersPage, isProfilePage, onLoginClick }) {
  return (
    <header className={`admin-topbar fixed left-0 right-0 top-0 z-20 border-b border-[#e5e7eb] bg-white shadow-[0_4px_12px_rgba(15,23,42,0.05)] ${isOwnersPage ? 'h-[96px]' : 'h-[108px]'}`}>
      <div className={`admin-topbar-inner relative flex h-full items-center justify-between ${isOwnersPage ? 'px-[76px]' : 'px-[82px]'}`} style={{ marginRight: sidebarWidth }} dir="ltr">
        <div className={`admin-topbar-actions flex items-center ${isOwnersPage ? 'gap-[23px]' : 'gap-6'}`}>
          {isProfilePage ? (
            <img src="/image/32.jpg" alt="Admin" className="h-[70px] w-[70px] rounded-full object-cover shadow-[0_14px_35px_rgba(15,23,42,0.18)]" />
          ) : (
            <button onClick={onLoginClick} className={`${isOwnersPage ? 'h-[54px] rounded-[7px] px-[24px] text-[20px]' : 'rounded-[8px] px-7 py-4 text-[21px]'} bg-[#075bbf] font-bold text-white`} type="button">
              تسجيل الدخول
            </button>
          )}
          <button className={`${isOwnersPage ? 'h-[54px] w-[54px]' : 'h-[60px] w-[60px]'} flex items-center justify-center rounded-full bg-[#f3f4f7] text-[#075bbf]`} type="button">
            {iconFor('bell')}
          </button>
          <button className={`${isOwnersPage ? 'h-[54px] w-[54px]' : 'h-[60px] w-[60px]'} flex items-center justify-center rounded-full bg-[#f3f4f7] text-[#075bbf]`} type="button">
            {iconFor('chat')}
          </button>
        </div>
        <div className={`admin-topbar-search relative -translate-x-[30px] ${isOwnersPage ? 'absolute left-1/2 w-[620px] -translate-x-[calc(50%+30px)]' : 'w-[660px]'}`}>
          <input
            dir="rtl"
            className={`${isOwnersPage ? 'h-[64px]' : 'h-[68px]'} w-full rounded-[18px] border border-[#e7e9ef] bg-[#fbfbfc] px-20 text-right text-[22px] outline-none placeholder:text-[#c9c9c9]`}
            placeholder="بحث ..."
          />
          <span className="absolute left-8 top-1/2 -translate-y-1/2 text-[#075bbf]">
            {iconFor('search', 'h-8 w-8')}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
