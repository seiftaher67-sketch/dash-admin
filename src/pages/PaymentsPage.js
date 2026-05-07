import { iconFor } from '../components/Icon';

const payments = [
  { id: 1, date: '2024-01-15', amount: 'ريال 125,000', property: 'شقة العليا الفاخرة', tenant: 'أحمد محمد السعيد', status: 'مكتمل', avatar: '/image/32.jpg' },
  { id: 2, date: '2024-01-15', amount: 'ريال 125,000', property: 'دوبلكس العروبة', tenant: 'أحمد محمد السعيد', status: 'مكتمل', avatar: '/image/1.jpg' },
  { id: 3, date: '2024-01-15', amount: 'ريال 125,000', property: 'شقة العليا الفاخرة', tenant: 'أحمد محمد السعيد', status: 'مكتمل', avatar: '/image/32.jpg' },
  { id: 4, date: '2024-01-15', amount: 'ريال 125,000', property: 'فيلا فاخرة', tenant: 'أحمد محمد السعيد', status: 'مكتمل', avatar: '/image/1.jpg' },
  { id: 5, date: '2024-01-15', amount: 'ريال 125,000', property: 'شقة سكنية', tenant: 'أحمد محمد السعيد', status: 'مكتمل', avatar: '/image/32.jpg' },
];

function SmallIcon({ children, className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      {children}
    </svg>
  );
}

function PaymentStatus({ status }) {
  return (
    <span className="inline-flex h-[55px] min-w-[126px] flex-row items-center justify-center gap-[17px] rounded-[25px] bg-[#e8f8ed] px-[28px] text-[18px] font-extrabold text-[#25bf58]">
      <span>{status}</span>
      <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#31c45d] text-white">✓</span>
    </span>
  );
}

function PaymentsPage() {
  return (
    <section className="relative min-h-[calc(100vh-96px)] bg-white pt-[106px] text-[#050505]" dir="rtl">
      <button type="button" className="absolute left-0 top-[129px] flex h-[62px] w-[222px] items-center justify-center gap-[18px] rounded-[8px] bg-[#075bbf] text-[22px] font-extrabold leading-none text-white">
        <span>إعادة تعيين</span>
        <SmallIcon className="h-8 w-8">
          <path d="M20 12a8 8 0 1 1-2.35-5.65" />
          <path d="M20 4v6h-6" />
        </SmallIcon>
      </button>

      <section className="absolute right-0 top-[76px] grid grid-cols-[560px_405px] items-end gap-[28px]">
        <label className="flex flex-col gap-[20px]">
          <span className="text-center text-[23px] font-extrabold leading-none">البحث</span>
          <div className="flex h-[62px] w-full flex-row-reverse items-center justify-center gap-[16px] rounded-[15px] border border-[#e5e7ec] bg-[#fdfdfd] px-[20px] text-[#c8c8c8]">
            <span className="min-w-0 truncate text-[18px] font-medium">أبحث بالاسم المستأجر، العقار أو رقم الحجز ...</span>
            {iconFor('search', 'h-[42px] w-[42px]')}
          </div>
        </label>

        <label className="flex flex-col gap-[20px]">
          <span className="text-center text-[23px] font-extrabold leading-none">حالة الدفع</span>
          <button type="button" className="flex h-[62px] w-full items-center justify-center gap-[72px] rounded-[15px] border border-[#e5e7ec] bg-[#fdfdfd] px-[20px] text-[21px] font-medium text-[#4a4a4a]">
            <span>⌄</span>
            <span>جميع الحالات</span>
          </button>
        </label>
      </section>

      <section className="mt-[163px] overflow-hidden rounded-[24px] border border-[#eceff4] bg-white shadow-[0_4px_10px_rgba(15,23,42,0.14)]">
        <div className="grid min-h-[66px] grid-cols-[minmax(230px,0.9fr)_minmax(230px,0.9fr)_minmax(310px,1.2fr)_minmax(390px,1.45fr)_minmax(190px,0.72fr)] items-center gap-x-[22px] bg-[#f1f2f8] px-[58px] text-center text-[21px] font-medium text-[#454545]">
          <div>تاريخ التسجيل</div>
          <div>المبلغ</div>
          <div>العقار</div>
          <div>المستأجر</div>
          <div>حالة الدفع</div>
        </div>

        {payments.map((payment) => (
          <article key={payment.id} className="grid min-h-[102px] grid-cols-[minmax(230px,0.9fr)_minmax(230px,0.9fr)_minmax(310px,1.2fr)_minmax(390px,1.45fr)_minmax(190px,0.72fr)] items-center gap-x-[22px] bg-white px-[58px] text-[22px]">
            <div className="text-center text-[22px] font-normal text-[#8d8d8d]" dir="ltr">{payment.date}</div>
            <div className="whitespace-nowrap text-center text-[24px] font-bold text-[#075bbf]">{payment.amount}</div>
            <div className="whitespace-nowrap text-center text-[24px] font-medium text-[#050505]">{payment.property}</div>
            <div className="flex min-w-0 flex-row items-center justify-center gap-[24px]">
              <img src={payment.avatar} alt={payment.tenant} className="h-[58px] w-[58px] shrink-0 rounded-full border-[3px] border-[#e6eef4] object-cover" />
              <strong className="truncate text-[24px] font-bold leading-tight">{payment.tenant}</strong>
            </div>
            <div className="text-center"><PaymentStatus status={payment.status} /></div>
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

export default PaymentsPage;
