import { iconFor } from '../components/Icon';

const bookings = Array.from({ length: 6 }).map((_, index) => ({
  id: index + 1,
  number: '#2528',
  status: index % 3 === 0 ? 'ملغي' : 'منتهي',
  title: 'شقة سكنية - حي النرجس',
  location: 'مدينة نصر - الحي العاشر',
  renter: 'محمد خالد',
  email: 'mohamed@example.com',
  period: '01 يناير 2024 - 31 ديسمبر 2024',
  price: '22,000 ريال / شهريا',
  image: '/image/1.jpg',
  avatar: index % 2 === 0 ? '/image/32.jpg' : '/image/1.jpg',
}));

function SmallIcon({ children, className = 'h-8 w-8', strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      {children}
    </svg>
  );
}

function BookingStatus({ status }) {
  const isCancelled = status === 'ملغي';

  return (
    <span
      className={`inline-flex h-[54px] min-w-[109px] flex-row items-center justify-center gap-[13px] rounded-[24px] px-[25px] text-[18px] font-extrabold ${
        isCancelled ? 'bg-[#fde7e7] text-[#ff3f46]' : 'bg-[#e8f8ed] text-[#25bf58]'
      }`}
    >
      <span>{status}</span>
      <span className={`grid h-[20px] w-[20px] place-items-center rounded-full text-[16px] leading-none text-white ${isCancelled ? 'bg-[#ff3f46]' : 'bg-[#31c45d]'}`}>
        {isCancelled ? '×' : '✓'}
      </span>
    </span>
  );
}

function BookingCard({ booking }) {
  return (
    <article className="relative min-h-[386px] rounded-[24px] border border-[#e8ebf1] bg-white px-[26px] py-[28px] shadow-[0_4px_10px_rgba(15,23,42,0.14)]">
      <div className="flex items-start justify-between">
        <span className="inline-flex h-[50px] min-w-[109px] flex-row-reverse items-center justify-center gap-[14px] rounded-[8px] bg-[#eeeeef] px-[14px] text-[20px] font-extrabold text-[#8d8d8d] shadow-[0_2px_7px_rgba(15,23,42,0.08)]">
          <span>{booking.number}</span>
          <SmallIcon className="h-[28px] w-[28px] text-[#8d8d8d]">
            <path d="M7 3h8l4 4v14H7z" />
            <path d="M15 3v5h4" />
            <path d="M10 15h4" />
            <path d="m15.5 17.5 2 2 3.5-4" />
          </SmallIcon>
        </span>

        <BookingStatus status={booking.status} />
      </div>

      <div className="mt-[33px] grid grid-cols-[minmax(260px,390px)_minmax(280px,1fr)] gap-[25px]">
        <img src={booking.image} alt={booking.title} className="h-[206px] w-full rounded-[7px] object-cover" />

        <div className="min-w-0 text-right">
          <h2 className="mb-[19px] mt-0 text-[22px] font-bold leading-none text-[#050505]">{booking.title}</h2>

          <div className="mb-[18px] flex flex-row-reverse items-center justify-start gap-[11px] text-[#075bbf]">
            <SmallIcon className="h-[22px] w-[22px]" strokeWidth={2.3}>
              <path d="M12 21s6-5.7 6-11A6 6 0 1 0 6 10c0 5.3 6 11 6 11Z" />
              <path d="M12 12.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z" />
            </SmallIcon>
            <span className="text-[20px] font-bold leading-none">{booking.location}</span>
          </div>

          <div className="h-px bg-[#e8e8e8]" />

          <div className="flex min-h-[84px] flex-row items-center justify-end gap-[18px]">
            <img src={booking.avatar} alt={booking.renter} className="h-[50px] w-[50px] rounded-full object-cover" />
            <div className="min-w-0 text-right">
              <p className="m-0 text-[21px] font-medium leading-none text-[#050505]">{booking.renter}</p>
              <p className="mb-0 mt-[19px] truncate text-left text-[20px] font-medium text-[#8d8d8d]" dir="ltr">{booking.email}</p>
            </div>
          </div>

          <div className="h-px bg-[#e8e8e8]" />

          <div className="flex min-h-[67px] flex-row-reverse items-center justify-start gap-[16px] text-[#8d8d8d]">
            <SmallIcon className="h-[24px] w-[24px]">
              <path d="M7 3v4M17 3v4M4 9h16M5 5h14v16H5z" />
              <path d="M8 13h2M12 13h2M16 13h2M8 17h2M12 17h2" />
            </SmallIcon>
            <span className="text-[20px] font-medium leading-none">{booking.period}</span>
          </div>
        </div>
      </div>

      <div className="mt-[21px] h-px bg-[#e8e8e8]" />

      <footer className="mt-[25px] flex items-center justify-between">
        <div className="flex flex-row-reverse items-center gap-[31px]">
          <button type="button" className="text-[#ff3038]" aria-label="حذف">
            {iconFor('trash', 'h-[30px] w-[30px]')}
          </button>
          <button type="button" className="text-[#075bbf]" aria-label="تعديل">
            {iconFor('edit', 'h-[30px] w-[30px]')}
          </button>
          <button type="button" className="text-[#075bbf]" aria-label="عرض">
            {iconFor('eye', 'h-[30px] w-[30px]')}
          </button>
        </div>

        <strong className="text-[26px] font-medium leading-none text-[#075bbf]">{booking.price}</strong>
      </footer>
    </article>
  );
}

function BookingsPage() {
  return (
    <section className="relative min-h-[calc(100vh-96px)] bg-white pt-[106px] text-[#050505]" dir="rtl">
      <button type="button" className="absolute right-0 top-[143px] flex h-[62px] w-[222px] items-center justify-center gap-[18px] rounded-[8px] bg-[#075bbf] text-[22px] font-extrabold leading-none text-white">
        <span>إعادة تعيين</span>
        <SmallIcon className="h-8 w-8">
          <path d="M20 12a8 8 0 1 1-2.35-5.65" />
          <path d="M20 4v6h-6" />
        </SmallIcon>
      </button>

      <section className="absolute left-0 right-[645px] top-[76px] grid grid-cols-[minmax(520px,1fr)_405px] items-end gap-[38px]">
        <label className="flex flex-col gap-[20px]">
          <span className="text-[23px] font-extrabold leading-none">البحث</span>
          <div className="flex h-[62px] flex-row-reverse items-center justify-start gap-[22px] rounded-[15px] border border-[#e5e7ec] bg-[#fdfdfd] px-[21px] text-[#c8c8c8]">
            <span className="text-[21px] font-medium">أبحث بالاسم المستأجر، العقار أو رقم الحجز ...</span>
            {iconFor('search', 'h-[42px] w-[42px]')}
          </div>
        </label>

        <label className="flex flex-col gap-[20px]">
          <span className="text-[23px] font-extrabold leading-none">حالة الحجز</span>
          <button type="button" className="flex h-[62px] items-center justify-between rounded-[15px] border border-[#e5e7ec] bg-[#fdfdfd] px-[20px] text-[21px] font-medium text-[#4a4a4a]">
            <span>⌄</span>
            <span>جميع الحالات</span>
          </button>
        </label>
      </section>

      <section className="mt-[163px] grid grid-cols-2 gap-x-[113px] gap-y-[45px]">
        {bookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </section>

      <footer className="mt-[58px] flex items-center justify-center gap-[25px]" dir="ltr" aria-label="ترقيم الصفحات">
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

export default BookingsPage;
