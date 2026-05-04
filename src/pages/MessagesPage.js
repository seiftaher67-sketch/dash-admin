import { iconFor } from '../components/Icon';

const conversations = [
  { id: 1, name: 'محمد خالد', type: 'شكوى', tone: 'danger', avatar: '/image/32.jpg', unread: 2 },
  { id: 2, name: 'محمد خالد', type: 'شكوى', tone: 'danger', avatar: '/image/1.jpg', unread: 2 },
  { id: 3, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/32.jpg', unread: null },
  { id: 4, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/1.jpg', unread: null },
  { id: 5, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/32.jpg', unread: null },
  { id: 6, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/1.jpg', unread: null },
];

function SmallIcon({ children, className = 'h-8 w-8', strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      {children}
    </svg>
  );
}

function ConversationItem({ item }) {
  const chipClass = item.tone === 'danger' ? 'bg-[#fde7e7] text-[#ff3f46]' : 'bg-[#e7f0f9] text-[#075bbf]';

  return (
    <article className="relative min-h-[154px] border-t border-[#eef0f4] px-[31px] py-[22px] text-right">
      <div className="flex flex-row items-start justify-end gap-[21px]">
        <div className="relative shrink-0">
          <img src={item.avatar} alt={item.name} className="h-[70px] w-[70px] rounded-full object-cover" />
          <span className="absolute bottom-[4px] right-[-3px] h-[14px] w-[14px] rounded-full border-2 border-white bg-[#31c45d]" />
        </div>
        <div className="min-w-0">
          <h3 className="m-0 text-[23px] font-bold leading-none text-[#050505]">{item.name}</h3>
          <span className={`mt-[26px] inline-flex h-[31px] min-w-[88px] items-center justify-center rounded-[18px] px-[18px] text-[16px] font-bold ${chipClass}`}>
            {item.type}
          </span>
        </div>
      </div>

      <div className="mt-[31px] flex items-center justify-between">
        <span className="text-[18px] font-medium text-[#8d8d8d]">منذ 10 دقائق</span>
        <p className="m-0 truncate pr-[8px] text-[21px] font-medium text-[#333333]">مرحباً، هناك مشكلة في الكهرباء</p>
      </div>

      {item.unread ? (
        <span className="absolute bottom-[22px] left-[31px] grid h-[36px] w-[36px] place-items-center rounded-full bg-[#075bbf] text-[20px] font-bold text-white">
          {item.unread}
        </span>
      ) : null}
    </article>
  );
}

function IncomingMessage() {
  return (
    <div className="ml-auto w-[435px] rounded-[4px] bg-white px-[30px] py-[20px] text-right shadow-[0_4px_10px_rgba(15,23,42,0.14)]">
      <p className="m-0 text-[24px] font-extrabold leading-relaxed text-[#050505]">مرحباً، هناك مشكلة في الكهرباء</p>
      <div className="mt-[15px] flex flex-row-reverse items-center justify-start gap-[15px] text-[#8d8d8d]">
        <span className="text-[19px] font-medium">10:30 ص</span>
        <span className="text-[24px] font-bold text-[#075bbf]">✓✓</span>
      </div>
    </div>
  );
}

function OutgoingMessage() {
  return (
    <div className="mr-auto w-[450px] rounded-[12px] bg-[#3889e6] px-[28px] py-[22px] text-right text-white shadow-[0_4px_10px_rgba(15,23,42,0.18)]">
      <p className="m-0 text-[24px] font-medium leading-relaxed">شكراً على التواصل، سنرسل فني الصيانة</p>
      <div className="mt-[17px] flex flex-row-reverse items-center justify-start gap-[15px]">
        <span className="text-[19px] font-medium">10:30 ص</span>
        <span className="text-[24px] font-bold">✓✓</span>
      </div>
    </div>
  );
}

function MessagesPage() {
  return (
    <section className="min-h-[calc(100vh-96px)] bg-white pt-[67px] text-[#050505]" dir="rtl">
      <div className="grid h-[930px] overflow-hidden rounded-[24px] border border-[#e8ebf1] bg-white shadow-[0_1px_1px_rgba(15,23,42,0.02)]" style={{ gridTemplateColumns: '520px minmax(0, 1fr)' }} dir="ltr">
        <aside className="border-r border-[#e8ebf1] bg-white" dir="rtl">
          <div className="px-[28px] pb-[28px] pt-[45px]">
            <div className="relative">
              <input
                className="h-[61px] w-full rounded-[18px] border border-[#e7e9ef] bg-white px-[70px] text-right text-[21px] outline-none placeholder:text-[#c9c9c9]"
                placeholder="بحث في المحادثات ..."
              />
              <span className="absolute left-[21px] top-1/2 -translate-y-1/2 text-[#075bbf]">
                {iconFor('search', 'h-[36px] w-[36px]')}
              </span>
            </div>

            <div className="mt-[28px] flex flex-row-reverse items-center gap-[18px] overflow-hidden">
              <button type="button" className="h-[57px] min-w-[94px] rounded-[26px] bg-[#075bbf] px-[31px] text-[25px] font-medium text-white">الكل</button>
              <button type="button" className="h-[57px] min-w-[139px] rounded-[26px] border border-[#e8ebf1] bg-white px-[29px] text-[24px] font-medium text-[#050505]">غير مقروء</button>
              <button type="button" className="h-[57px] min-w-[131px] rounded-[26px] border border-[#e8ebf1] bg-white px-[29px] text-[24px] font-medium text-[#050505]">الشكاوى</button>
              <button type="button" className="h-[57px] min-w-[111px] rounded-[26px] border border-[#e8ebf1] bg-white px-[28px] text-[24px] font-medium text-[#050505]">الحجوزات</button>
            </div>
          </div>

          <div className="border-t border-[#eef0f4]">
            {conversations.map((item) => (
              <ConversationItem key={item.id} item={item} />
            ))}
          </div>
        </aside>

        <main className="flex min-w-0 flex-col bg-[#fafbfc]" dir="rtl">
          <header className="flex h-[145px] items-center justify-between border-b border-[#e8ebf1] bg-white px-[44px]">
            <div className="flex flex-row items-center gap-[24px]">
              <div className="relative">
                <img src="/image/32.jpg" alt="محمد خالد" className="h-[70px] w-[70px] rounded-full object-cover" />
                <span className="absolute bottom-[5px] right-[-3px] h-[13px] w-[13px] rounded-full border-2 border-white bg-[#31c45d]" />
              </div>
              <div className="text-right">
                <h2 className="m-0 text-[25px] font-extrabold leading-none text-[#050505]">محمد خالد</h2>
                <p className="mb-0 mt-[25px] text-[20px] font-medium leading-none text-[#8d8d8d]">مستأجر</p>
              </div>
            </div>

            <div className="flex flex-row-reverse items-center gap-[42px] text-[#075bbf]">
              <button type="button" className="grid h-[58px] w-[58px] place-items-center rounded-full border border-[#e8ebf1] bg-white" aria-label="اتصال">
                <SmallIcon className="h-[31px] w-[31px]">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z" />
                </SmallIcon>
              </button>
              <button type="button" className="text-[31px] font-bold leading-none text-[#8d8d8d]" aria-label="المزيد">...</button>
            </div>
          </header>

          <div className="flex-1 overflow-hidden px-[44px] py-[31px]">
            <div className="flex h-full flex-col gap-[86px]">
              <IncomingMessage />
              <OutgoingMessage />
              <IncomingMessage />
              <OutgoingMessage />
              <IncomingMessage />
            </div>
          </div>

          <footer className="flex h-[125px] items-center gap-[28px] border-t border-[#e8ebf1] bg-white px-[37px]">
            <button type="button" className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-[12px] border border-[#e8ebf1] bg-white text-[#050505]" aria-label="إرفاق">
              <SmallIcon className="h-[31px] w-[31px]" strokeWidth={2.3}>
                <path d="M10 13a5 5 0 0 0 7.1 0l3.2-3.2a4 4 0 0 0-5.7-5.7l-8.5 8.5a6 6 0 0 0 8.5 8.5l7.1-7.1" />
              </SmallIcon>
            </button>
            <button type="button" className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-[12px] border border-[#e8ebf1] bg-white text-[#050505]" aria-label="رموز">
              <SmallIcon className="h-[33px] w-[33px]" strokeWidth={2}>
                <circle cx="12" cy="12" r="9" />
                <path d="M8 10h.01M16 10h.01M8 15c1.1 1.2 2.4 1.8 4 1.8s2.9-.6 4-1.8" />
              </SmallIcon>
            </button>
            <input
              className="h-[62px] min-w-0 flex-1 rounded-[15px] border border-[#e8ebf1] bg-white px-[28px] text-right text-[22px] outline-none placeholder:text-[#c9c9c9]"
              placeholder="أكتب رسالتك هنا ...."
            />
            <button type="button" className="grid h-[73px] w-[73px] shrink-0 place-items-center rounded-full bg-[#075bbf] text-white" aria-label="إرسال">
              <SmallIcon className="h-[36px] w-[36px] fill-white" strokeWidth={2}>
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4 20-7Z" />
              </SmallIcon>
            </button>
          </footer>
        </main>
      </div>
    </section>
  );
}

export default MessagesPage;
