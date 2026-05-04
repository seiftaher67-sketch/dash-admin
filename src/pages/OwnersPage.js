import { iconFor } from '../components/Icon';

const owners = Array.from({ length: 5 }).map((_, index) => ({
  id: index + 1,
  name: 'أحمد محمد السعيد',
  email: 'ahmed@example.com',
  properties: 5,
  revenue: 'ريال 125,000',
  status: 'نشط',
  registeredAt: '2024-01-15',
  avatar: index % 2 === 0 ? '/image/32.jpg' : '/image/1.jpg',
}));

function SmallIcon({ children, className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      {children}
    </svg>
  );
}

function OwnersPage() {
  return (
    <section className="relative min-h-[calc(100vh-96px)] bg-white pt-[53px] text-[#050505]" dir="rtl">
      <div className="flex w-[340px] flex-col items-end gap-[82px]">
        <div className="flex items-center gap-[26px]">
          <button type="button" className="flex h-[56px] w-[206px] items-center justify-center gap-[18px] rounded-[8px] bg-[#075bbf] text-[22px] font-extrabold leading-none text-white">
            <span className="text-[38px] font-normal leading-none">+</span>
            <span>أضافة مالك</span>
          </button>

          <button type="button" className="flex h-[56px] w-[100px] items-center justify-center gap-[13px] rounded-[8px] bg-[#075bbf] text-[19px] font-extrabold leading-none text-white">
            <span>CSV</span>
            <SmallIcon className="h-[30px] w-[30px]">
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </SmallIcon>
          </button>
        </div>

        <button type="button" className="flex h-[62px] w-[222px] items-center justify-center gap-[18px] rounded-[8px] bg-[#075bbf] text-[22px] font-extrabold leading-none text-white">
          <span>إعادة تعيين</span>
          <SmallIcon className="h-8 w-8">
            <path d="M20 12a8 8 0 1 1-2.35-5.65" />
            <path d="M20 4v6h-6" />
          </SmallIcon>
        </button>
      </div>

      <header className="absolute right-[950px] top-[91px]">
        <h1 className="m-0 text-[28px] font-extrabold leading-none">الملاك</h1>
      </header>

      <section className="absolute left-0 right-[424px] top-[169px] grid grid-cols-[405px_minmax(460px,1fr)] items-end gap-[38px]">
        <label className="flex flex-col gap-[20px]">
          <span className="text-[23px] font-extrabold leading-none">الحالة</span>
          <button type="button" className="flex h-[62px] items-center justify-between rounded-[15px] border border-[#e5e7ec] bg-[#fdfdfd] px-[20px] text-[21px] font-medium text-[#4a4a4a]">
            <span>⌄</span>
            <span>جميع الحالات</span>
          </button>
        </label>

        <label className="flex flex-col gap-[20px]">
          <span className="text-[23px] font-extrabold leading-none">البحث</span>
          <div className="flex h-[62px] flex-row-reverse items-center justify-start gap-[22px] rounded-[15px] border border-[#e5e7ec] bg-[#fdfdfd] px-[21px] text-[#c8c8c8]">
            <span className="text-[22px] font-medium">أبحث بالاسم أو الموقع ...</span>
            {iconFor('search', 'h-[42px] w-[42px]')}
          </div>
        </label>
      </section>

      <section className="mt-[44px] overflow-hidden rounded-[24px] border border-[#eceff4] bg-white shadow-[0_4px_10px_rgba(15,23,42,0.14)]">
        <div className="grid min-h-[66px] grid-cols-[minmax(285px,1.38fr)_minmax(270px,1.18fr)_minmax(150px,0.62fr)_minmax(230px,0.98fr)_minmax(170px,0.72fr)_minmax(185px,0.75fr)_minmax(110px,0.44fr)] items-center gap-x-[22px] bg-[#f1f2f8] px-[48px] text-center text-[21px] font-medium text-[#454545]">
          <div>اسم المالك</div>
          <div>البريد الالكتروني</div>
          <div>عدد العقارات</div>
          <div>إجمالي الإيراد</div>
          <div>حالة الحساب</div>
          <div>تاريخ التسجيل</div>
          <div>الإجراءات</div>
        </div>

        {owners.map((owner) => (
          <article key={owner.id} className="grid min-h-[102px] grid-cols-[minmax(285px,1.38fr)_minmax(270px,1.18fr)_minmax(150px,0.62fr)_minmax(230px,0.98fr)_minmax(170px,0.72fr)_minmax(185px,0.75fr)_minmax(110px,0.44fr)] items-center gap-x-[22px] bg-white px-[48px] text-[22px]">
            <div className="flex min-w-0 flex-row items-center justify-start gap-[20px]">
              <img src={owner.avatar} alt={owner.name} className="h-[58px] w-[58px] shrink-0 rounded-full border-[3px] border-[#e6eef4] object-cover" />
              <strong className="truncate text-[24px] font-bold leading-tight">{owner.name}</strong>
            </div>

            <div className="flex min-w-0 flex-row items-center justify-center gap-[17px]">
              <SmallIcon className="h-9 w-9 fill-[#075bbf] text-[#075bbf]">
                <path d="M12 2 20 5v6c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V5l8-3Z" />
                <path d="m8.5 12 2.2 2.2 4.8-5" stroke="#fff" />
              </SmallIcon>
              <span className="truncate text-left text-[22px] font-medium" dir="ltr">{owner.email}</span>
            </div>

            <div className="text-center text-[22px] font-medium">{owner.properties}</div>
            <div className="whitespace-nowrap text-center text-[24px] font-medium text-[#075bbf]">{owner.revenue}</div>
            <div className="text-center">
              <span className="inline-flex h-[55px] w-[126px] flex-row items-center justify-center gap-[17px] rounded-[25px] bg-[#e8f8ed] text-[18px] font-extrabold text-[#25bf58]">
                <span>{owner.status}</span>
                <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#31c45d] text-white">✓</span>
              </span>
            </div>
            <div className="text-center text-[22px] font-normal text-[#8d8d8d]" dir="ltr">{owner.registeredAt}</div>
            <button type="button" className="grid w-[70px] place-items-center text-[#8f8f8f]" aria-label="الإجراءات">
              <span className="text-[34px] leading-none">...</span>
            </button>
          </article>
        ))}
      </section>

      <footer className="mt-[59px] flex items-center justify-center gap-[25px]" dir="ltr" aria-label="ترقيم الصفحات">
        {['‹', '16', '15', '.....', '3', '2', '1', '›'].map((item) => (
          <button
            key={item}
            type="button"
            className={`grid h-[54px] min-w-[54px] place-items-center rounded-[8px] border border-[#e9edf4] px-4 text-[21px] font-normal ${
              item === '1' ? 'bg-[#075bbf] text-white' : item === '‹' ? 'bg-white text-[#075bbf]' : item === '›' ? 'bg-white text-[#d7d7d7]' : 'bg-white text-[#050505]'
            }`}
          >
            {item}
          </button>
        ))}
      </footer>
    </section>
  );
}

export default OwnersPage;
