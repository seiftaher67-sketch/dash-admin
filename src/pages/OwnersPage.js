import { iconFor } from '../components/Icon';

const owners = Array.from({ length: 5 }).map((_, index) => ({
  id: index + 1,
  name: 'أحمد محمد السعيد',
  email: 'ahmed@example.com',
  properties: 5,
  revenue: '125,000 ريال',
  status: 'نشط',
  registeredAt: '2024-01-15',
  avatar: index % 2 === 0 ? '/image/32.jpg' : '/image/31.png',
}));

function SmallIcon({ children, className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      {children}
    </svg>
  );
}

function SelectBox({ label, value }) {
  return (
    <label className="block">
      <span className="mb-5 block text-center text-[21px] font-bold text-black">{label}</span>
      <button type="button" className="flex h-[60px] w-full items-center justify-between rounded-[14px] border border-[#e5e7ec] bg-[#fdfdfd] px-6 text-[18px] font-medium text-[#4a4a4a]">
        <span>⌄</span>
        <span>{value}</span>
      </button>
    </label>
  );
}

function SearchBox() {
  return (
    <label className="block">
      <span className="mb-5 block text-center text-[21px] font-bold text-black">البحث</span>
      <div className="flex h-[60px] flex-row-reverse items-center justify-start gap-5 rounded-[14px] border border-[#e5e7ec] bg-[#fdfdfd] px-6 text-[#c8c8c8]">
        <span className="text-[18px] font-medium">أبحث بالاسم أو الموقع ...</span>
        {iconFor('search', 'h-8 w-8')}
      </div>
    </label>
  );
}

function OwnersPage() {
  return (
    <section className="min-h-[calc(100vh-96px)] bg-white pt-6 text-[#050505] [zoom:1.12]" dir="rtl">
      <div className="mb-10 grid items-start gap-10 [direction:ltr] xl:grid-cols-[300px_minmax(0,1fr)]">
        <div className="space-y-12 justify-self-start" dir="rtl">
          <div className="flex items-center gap-6">
            <button type="button" className="flex h-[58px] w-[198px] items-center justify-center gap-4 rounded-[8px] bg-[#075bbf] text-[20px] font-extrabold leading-none text-white">
              <span className="text-[34px] font-normal leading-none">+</span>
              <span>أضافة مالك</span>
            </button>

            <button type="button" className="flex h-[58px] w-[94px] items-center justify-center gap-3 rounded-[8px] bg-[#075bbf] text-[17px] font-extrabold leading-none text-white">
              <span>CSV</span>
              <SmallIcon className="h-7 w-7">
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
              </SmallIcon>
            </button>
          </div>

          <button type="button" className="flex h-[64px] w-[222px] items-center justify-center gap-5 rounded-[8px] bg-[#075bbf] text-[21px] font-extrabold leading-none text-white">
            <span>إعادة تعيين</span>
            <SmallIcon className="h-8 w-8">
              <path d="M20 12a8 8 0 1 1-2.35-5.65" />
              <path d="M20 4v6h-6" />
            </SmallIcon>
          </button>
        </div>

        <div dir="rtl">
          <h1 className="mb-12 text-right text-[32px] font-extrabold leading-none">الملاك</h1>
          <div className="grid items-end gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
            <SelectBox label="الحالة" value="جميع الحالات" />
            <SearchBox />
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-[12px] border border-[#eceff4] bg-white shadow-[0_2px_5px_rgba(15,23,42,0.08)]">
        <table className="w-full table-fixed border-collapse text-center">
          <thead>
            <tr className="h-[66px] bg-[#f1f2f8] text-[18px] font-medium text-[#777]">
              <th className="px-6 text-right">اسم المالك</th>
              <th className="px-6">البريد الالكتروني</th>
              <th className="w-[145px] px-6">عدد العقارات</th>
              <th className="w-[180px] px-6">إجمالي الإيراد</th>
              <th className="w-[160px] px-6">حالة الحساب</th>
              <th className="w-[170px] px-6">تاريخ التسجيل</th>
              <th className="w-[115px] px-6">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {owners.map((owner) => (
              <tr key={owner.id} className="h-[92px] border-b border-[#f0f1f5] text-[17px] last:border-b-0">
                <td className="px-6">
                  <div className="flex min-w-0 items-center justify-start gap-4">
                    <img src={owner.avatar} alt={owner.name} className="h-[52px] w-[52px] shrink-0 rounded-full object-cover" />
                    <span className="truncate text-[19px] font-medium text-black">{owner.name}</span>
                  </div>
                </td>
                <td className="px-6">
                  <div className="flex min-w-0 items-center justify-center gap-4">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#075bbf] text-[11px] text-white">✓</span>
                    <span className="truncate text-left font-medium text-black" dir="ltr">{owner.email}</span>
                  </div>
                </td>
                <td className="px-6 font-medium text-black">{owner.properties}</td>
                <td className="px-6 whitespace-nowrap font-medium text-[#075bbf]">{owner.revenue}</td>
                <td className="px-6">
                  <span className="inline-flex h-[44px] min-w-[105px] items-center justify-center gap-4 rounded-full bg-[#e8f8ed] px-6 text-[16px] font-extrabold text-[#25bf58]">
                    <span>{owner.status}</span>
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#31c45d] text-[12px] text-white">✓</span>
                  </span>
                </td>
                <td className="px-6 font-normal text-[#8d8d8d]" dir="ltr">{owner.registeredAt}</td>
                <td className="px-6 text-[#8f8f8f]">
                  <button type="button" className="text-[28px] leading-none" aria-label="الإجراءات">...</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer className="mt-8 flex items-center justify-end gap-4" dir="ltr" aria-label="ترقيم الصفحات">
        {['‹', '16', '15', '.....', '3', '2', '1'].map((item) => (
          <button
            key={item}
            type="button"
            className={`grid h-[44px] min-w-[44px] place-items-center rounded-[7px] border border-[#e9edf4] px-3 text-[16px] font-normal ${
              item === '1' ? 'bg-[#075bbf] text-white' : item === '‹' ? 'bg-white text-[#075bbf]' : 'bg-white text-[#050505]'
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
