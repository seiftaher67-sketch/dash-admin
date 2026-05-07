import { useState } from 'react';
import { iconFor } from '../components/Icon';

const conversations = [
  { id: 1, name: 'محمد خالد', type: 'شكوى', tone: 'danger', avatar: '/image/32.jpg', unread: 2 },
  { id: 2, name: 'محمد خالد', type: 'شكوى', tone: 'danger', avatar: '/image/1.jpg', unread: 2 },
  { id: 3, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/32.jpg', unread: null },
  { id: 4, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/1.jpg', unread: null },
  { id: 5, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/32.jpg', unread: null },
  { id: 6, name: 'محمد خالد', type: 'حجوزات', tone: 'info', avatar: '/image/1.jpg', unread: null },
];

const emojis = ['😀', '😁', '😂', '😍', '😘', '😊', '😎', '😢', '😡', '👍', '🙏', '🎉', '❤️', '✅', '🔥', '⭐', '🏠', '🔧'];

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
    <article className="relative min-h-[132px] border-t border-[#eef0f4] px-[22px] py-[18px] text-right">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-row items-start justify-start gap-[16px]">
          <div className="relative shrink-0">
            <img src={item.avatar} alt={item.name} className="h-[56px] w-[56px] rounded-full object-cover" />
            <span className="absolute bottom-[2px] right-[-2px] h-[12px] w-[12px] rounded-full border-2 border-white bg-[#31c45d]" />
          </div>
          <div className="min-w-0 text-right">
            <h3 className="m-0 text-[18px] font-bold leading-none text-[#050505]">{item.name}</h3>
            <span className={`mt-[15px] inline-flex h-[27px] min-w-[64px] items-center justify-center rounded-[16px] px-[14px] text-[13px] font-bold ${chipClass}`}>
              {item.type}
            </span>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <span className="block text-[14px] font-medium text-[#8d8d8d]">منذ 10 دقائق</span>
        </div>
      </div>

      <div className="mt-[17px] flex items-center justify-start">
        <p className="m-0 truncate pr-[8px] text-[16px] font-medium text-[#333333]">مرحباً، هناك مشكلة في الكهرباء</p>
      </div>

      {item.unread ? (
        <span className="absolute bottom-[24px] left-[20px] grid h-[32px] w-[32px] place-items-center rounded-full bg-[#075bbf] text-[17px] font-bold text-white">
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
  const [message, setMessage] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);

  const addEmoji = (emoji) => {
    setMessage((current) => `${current}${emoji}`);
  };

  return (
    <section className="min-h-[calc(100vh-96px)] bg-white pt-[24px] text-[#050505]" dir="rtl">
      <div className="grid h-[calc(100vh-145px)] min-h-[930px] overflow-hidden rounded-[24px] border border-[#e8ebf1] bg-white shadow-[0_1px_1px_rgba(15,23,42,0.02)]" style={{ gridTemplateColumns: '520px minmax(0, 1fr)' }} dir="ltr">
        <aside className="flex min-h-0 flex-col border-r border-[#e8ebf1] bg-white" dir="rtl">
          <div className="shrink-0 px-[20px] pb-[17px] pt-[20px]">
            <div className="relative">
              <input
                className="h-[49px] w-full rounded-[12px] border border-[#e7e9ef] bg-white px-[54px] text-right text-[15px] outline-none placeholder:text-[#c9c9c9]"
                placeholder="بحث في المحادثات ..."
              />
              <span className="absolute left-[15px] top-1/2 -translate-y-1/2 text-[#075bbf]">
                {iconFor('search', 'h-[26px] w-[26px]')}
              </span>
            </div>

            <div className="mt-[18px] flex flex-row-reverse items-center gap-[12px] overflow-hidden">
              <button type="button" className="h-[43px] min-w-[70px] rounded-[20px] bg-[#075bbf] px-[22px] text-[17px] font-medium text-white">الكل</button>
              <button type="button" className="h-[43px] min-w-[96px] rounded-[20px] border border-[#e8ebf1] bg-white px-[20px] text-[16px] font-medium text-[#050505]">غير مقروء</button>
              <button type="button" className="h-[43px] min-w-[86px] rounded-[20px] border border-[#e8ebf1] bg-white px-[18px] text-[16px] font-medium text-[#050505]">الشكاوى</button>
              <button type="button" className="h-[43px] min-w-[72px] rounded-[20px] border border-[#e8ebf1] bg-white px-[18px] text-[16px] font-medium text-[#050505]">الحجوزات</button>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto border-t border-[#eef0f4]">
            {conversations.map((item) => (
              <ConversationItem key={item.id} item={item} />
            ))}
          </div>
        </aside>

        <main className="flex min-h-0 min-w-0 flex-col bg-[#fafbfc]" dir="rtl">
          <header className="flex h-[112px] items-center justify-between border-b border-[#e8ebf1] bg-white px-[44px]">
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

          <div className="min-h-0 flex-1 overflow-y-auto px-[44px] py-[31px]">
            <div className="flex min-h-full flex-col gap-[52px] pb-[18px]">
              <IncomingMessage />
              <OutgoingMessage />
              <IncomingMessage />
              <OutgoingMessage />
              <IncomingMessage />
            </div>
          </div>

          <footer className="relative flex h-[118px] shrink-0 items-center gap-[28px] border-t border-[#e8ebf1] bg-white px-[37px] shadow-[0_-8px_24px_rgba(15,23,42,0.03)]" dir="ltr">
            <button type="button" className="grid h-[73px] w-[73px] shrink-0 place-items-center rounded-full bg-[#075bbf] text-white" aria-label="إرسال">
              <SmallIcon className="h-[36px] w-[36px] fill-white" strokeWidth={2}>
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4 20-7Z" />
              </SmallIcon>
            </button>
            <div className="min-w-0 flex-1 rounded-[20px] bg-[#f4f8fd] p-[6px] shadow-[inset_0_0_0_1px_rgba(7,91,191,0.08)]">
              <input
                className="h-[74px] w-full rounded-[16px] border-2 border-[#b9d6f4] bg-white px-[34px] text-right text-[23px] font-medium text-[#050505] outline-none placeholder:font-medium placeholder:text-[#8a9aae] shadow-[0_8px_22px_rgba(7,91,191,0.10)] transition focus:border-[#075bbf] focus:shadow-[0_0_0_4px_rgba(7,91,191,0.10),0_8px_22px_rgba(7,91,191,0.12)]"
                placeholder="أكتب رسالتك هنا ...."
                dir="rtl"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onFocus={() => setShowEmojis(false)}
              />
            </div>
            <div className="relative shrink-0">
              {showEmojis ? (
                <div className="absolute bottom-[76px] right-0 grid w-[260px] grid-cols-6 gap-[8px] rounded-[16px] border border-[#e8ebf1] bg-white p-[12px] shadow-[0_12px_32px_rgba(15,23,42,0.16)]" dir="ltr">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className="grid h-[34px] w-[34px] place-items-center rounded-[8px] text-[22px] transition hover:bg-[#f1f5fb]"
                      onClick={() => addEmoji(emoji)}
                      aria-label={`emoji ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              ) : null}
              <button
                type="button"
                className="grid h-[62px] w-[62px] place-items-center rounded-[12px] border border-[#e8ebf1] bg-white text-[#050505]"
                aria-label="رموز"
                aria-expanded={showEmojis}
                onClick={() => setShowEmojis((current) => !current)}
              >
              <SmallIcon className="h-[33px] w-[33px]" strokeWidth={2}>
                <circle cx="12" cy="12" r="9" />
                <path d="M8 10h.01M16 10h.01M8 15c1.1 1.2 2.4 1.8 4 1.8s2.9-.6 4-1.8" />
              </SmallIcon>
              </button>
            </div>
            <button type="button" className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-[12px] border border-[#e8ebf1] bg-white text-[#050505]" aria-label="إرفاق">
              <SmallIcon className="h-[31px] w-[31px]" strokeWidth={2.3}>
                <path d="M10 13a5 5 0 0 0 7.1 0l3.2-3.2a4 4 0 0 0-5.7-5.7l-8.5 8.5a6 6 0 0 0 8.5 8.5l7.1-7.1" />
              </SmallIcon>
            </button>
          </footer>
        </main>
      </div>
    </section>
  );
}

export default MessagesPage;
