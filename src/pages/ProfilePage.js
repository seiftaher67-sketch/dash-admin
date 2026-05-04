import { iconFor } from '../components/Icon';

function SmallIcon({ children, className = 'h-8 w-8', strokeWidth = 2, fill = 'none' }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      {children}
    </svg>
  );
}

function InfoField({ label, value, icon, dir = 'rtl' }) {
  return (
    <label className="flex flex-col gap-[20px]">
      <span className="text-[19px] font-medium text-[#8d8d8d]">{label}</span>
      <div className="flex h-[61px] items-center justify-between rounded-[8px] border border-[#e8ebf1] bg-[#fbfcfe] px-[22px] text-[20px] font-medium text-[#202020]" dir={dir}>
        <span>{value}</span>
        <span className="text-[#075bbf]">{icon}</span>
      </div>
    </label>
  );
}

function Toggle() {
  return (
    <span className="relative block h-[36px] w-[70px] rounded-full bg-[#d8d8d8]">
      <span className="absolute left-[4px] top-[4px] h-[28px] w-[28px] rounded-full bg-white shadow-sm" />
    </span>
  );
}

function SettingRow({ title, subtitle, icon, left }) {
  return (
    <div className="flex min-h-[87px] items-center justify-between">
      <div className="flex items-center gap-[22px]">{left}</div>
      <div className="flex flex-row items-center gap-[19px] text-right">
        <div>
          <h3 className="m-0 text-[23px] font-medium text-[#050505]">{title}</h3>
          {subtitle ? <p className="mb-0 mt-[14px] text-[17px] font-medium text-[#8d8d8d]">{subtitle}</p> : null}
        </div>
        <span className="grid h-[47px] w-[47px] place-items-center rounded-[8px] bg-[#e9f1fb] text-[#075bbf]">{icon}</span>
      </div>
    </div>
  );
}

const staffCards = Array.from({ length: 4 }).map((_, index) => ({
  id: index + 1,
  name: 'محمد خالد',
  email: 'mohammed.k@realestate.com',
  avatar: index % 2 === 0 ? '/image/32.jpg' : '/image/1.jpg',
}));

function StaffCard({ staff }) {
  return (
    <article className="rounded-[24px] border border-[#e0e4eb] bg-white p-[23px] shadow-[0_4px_10px_rgba(15,23,42,0.14)]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-[15px]">
          <span className="grid h-[35px] min-w-[70px] place-items-center rounded-[18px] bg-[#e8f8ed] px-[18px] text-[16px] font-medium text-[#25bf58]">نشط</span>
          <span className="grid h-[35px] min-w-[104px] place-items-center rounded-[18px] bg-[#e7f0f9] px-[18px] text-[16px] font-medium text-[#075bbf]">مسؤول فرعي</span>
        </div>
        <div className="flex flex-row items-center gap-[17px] text-right">
          <div>
            <h3 className="m-0 text-[21px] font-bold text-[#050505]">{staff.name}</h3>
            <p className="mb-0 mt-[14px] text-[17px] font-medium text-[#8d8d8d]" dir="ltr">{staff.email}</p>
          </div>
          <div className="relative">
            <img src={staff.avatar} alt={staff.name} className="h-[60px] w-[60px] rounded-full object-cover" />
            <span className="absolute bottom-[3px] right-[-3px] h-[13px] w-[13px] rounded-full border-2 border-white bg-[#31c45d]" />
          </div>
        </div>
      </div>

      <div className="my-[27px] h-px bg-[#e8e8e8]" />

      <div className="text-right">
        <h4 className="m-0 text-[18px] font-medium text-[#050505]">الصلاحيات</h4>
        <div className="mt-[20px] flex flex-row-reverse gap-[16px]">
          {['اعتماد/رفض عقار', 'إضافة عقار', 'تعديل عقار'].map((item) => (
            <span key={item} className="rounded-[17px] bg-[#dfeaf6] px-[20px] py-[11px] text-[16px] font-medium text-[#075bbf]">{item}</span>
          ))}
        </div>
      </div>

      <div className="my-[27px] h-px bg-[#e8e8e8]" />

      <footer className="flex items-center gap-[22px]">
        <button type="button" className="grid h-[50px] w-[50px] place-items-center rounded-[7px] bg-[#fde7e7] text-[#ff3038]" aria-label="حذف">
          {iconFor('trash', 'h-[25px] w-[25px]')}
        </button>
        <button type="button" className="grid h-[50px] w-[50px] place-items-center rounded-[7px] bg-[#e8f8ed] text-[#25bf58]" aria-label="تفعيل">
          <span className="grid h-[22px] w-[22px] place-items-center rounded-full border border-current">✓</span>
        </button>
        <button type="button" className="flex h-[50px] flex-1 items-center justify-center gap-[16px] rounded-[13px] border border-[#075bbf] text-[18px] font-medium text-[#075bbf]">
          <span>تعديل</span>
          {iconFor('edit', 'h-[25px] w-[25px]')}
        </button>
      </footer>
    </article>
  );
}

function ProfilePage() {
  return (
    <section className="min-h-[calc(100vh-96px)] bg-white pt-[31px] text-[#050505]" dir="rtl">
      <section className="rounded-[18px] border border-[#e8ebf1] bg-white px-[30px] py-[30px] shadow-[0_4px_10px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between">
          <div className="flex flex-row-reverse items-center gap-[29px]">
            <button type="button" className="flex h-[48px] w-[216px] items-center justify-center gap-[16px] rounded-[7px] bg-[#075bbf] text-[20px] font-extrabold text-white">
              <span>تعديل الملف الشخصي</span>
              {iconFor('edit', 'h-[26px] w-[26px]')}
            </button>
            <button type="button" className="flex h-[48px] w-[181px] items-center justify-center gap-[18px] rounded-[7px] border border-[#e8ebf1] bg-white text-[17px] font-medium text-[#050505] shadow-[0_2px_7px_rgba(15,23,42,0.08)]">
              <span>تغيير كلمة المرور</span>
              <SmallIcon className="h-[25px] w-[25px] text-[#075bbf]"><path d="M21 2 11 12" /><path d="M15 2h6v6" /><path d="M7 14a5 5 0 1 0 3 9 5 5 0 0 0-3-9Z" /></SmallIcon>
            </button>
          </div>

          <div className="flex flex-row items-center gap-[31px]">
            <div className="text-right">
              <div className="flex flex-row-reverse items-center gap-[15px]">
                <h1 className="m-0 text-[26px] font-bold text-[#050505]">أحمد محمد السعيد</h1>
                <img src="/image/31.png" alt="" className="h-[25px] w-[25px]" />
              </div>
              <div className="mt-[25px] flex flex-row-reverse items-center gap-[16px]">
                <span className="rounded-[7px] border border-[#e8ebf1] px-[15px] py-[7px] text-[16px] font-medium text-[#202020]">Admin</span>
                <span className="text-[18px] font-medium text-[#8d8d8d]" dir="ltr">ahmed.admin@realestate.com</span>
              </div>
            </div>
            <div className="relative">
              <img src="/image/32.jpg" alt="أحمد محمد السعيد" className="h-[96px] w-[96px] rounded-full border-[3px] border-[#075bbf] object-cover" />
              <button type="button" className="absolute bottom-[-8px] right-[-8px] grid h-[33px] w-[33px] place-items-center rounded-full border-4 border-white bg-[#075bbf] text-white" aria-label="تغيير الصورة">
                <SmallIcon className="h-[18px] w-[18px]"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3" /></SmallIcon>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-[31px] rounded-[18px] border border-[#e8ebf1] bg-white px-[30px] py-[40px] shadow-[0_4px_10px_rgba(15,23,42,0.12)]">
        <h2 className="m-0 text-right text-[27px] font-extrabold">البيانات الشخصية</h2>
        <div className="mt-[56px] grid grid-cols-3 gap-x-[126px] gap-y-[39px]">
          <InfoField label="الاسم بالكامل" value="أحمد محمد السعيد" icon={<SmallIcon className="h-[22px] w-[22px]" fill="currentColor"><path d="M16 19a4 4 0 0 0-8 0" /><path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></SmallIcon>} />
          <InfoField label="أسم المستخدم" value="ahmed.mohamed" icon={<SmallIcon className="h-[22px] w-[22px]" fill="currentColor"><path d="M16 19a4 4 0 0 0-8 0" /><path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></SmallIcon>} dir="ltr" />
          <InfoField label="البريد الإلكتروني" value="ahmed.admin@realestate.com" icon={<SmallIcon className="h-[24px] w-[24px]" fill="currentColor"><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" stroke="#fff" /></SmallIcon>} dir="ltr" />
          <InfoField label="رقم الجوال" value="+966 055 234 7890" icon={<SmallIcon className="h-[24px] w-[24px]" fill="currentColor"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z" /></SmallIcon>} dir="ltr" />
        </div>
      </section>

      <section className="mt-[31px] rounded-[18px] border border-[#e8ebf1] bg-white px-[30px] py-[42px] shadow-[0_4px_10px_rgba(15,23,42,0.12)]">
        <h2 className="m-0 text-right text-[27px] font-extrabold">الإعدادات</h2>
        <div className="mt-[44px] space-y-[22px]">
          <SettingRow title="تغيير كلمة المرور" subtitle="تحديث كلمة المرور الخاصة بك" icon={<SmallIcon className="h-[25px] w-[25px]"><path d="M17 10V7a5 5 0 0 0-10 0v3" /><path d="M5 10h14v11H5z" /><path d="M12 15v2" /></SmallIcon>} />
          <SettingRow title="المصادقة الثنائية" subtitle="تفعيل طبقة أمان إضافية" icon={<SmallIcon className="h-[25px] w-[25px]"><path d="M21 2 11 12" /><path d="M15 2h6v6" /><path d="M7 14a5 5 0 1 0 3 9 5 5 0 0 0-3-9Z" /></SmallIcon>} left={<Toggle />} />
          <SettingRow title="آخر تسجيل دخول" icon={<SmallIcon className="h-[25px] w-[25px]"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v6h6" /><path d="M12 7v5l3 2" /></SmallIcon>} left={<span className="text-[17px] font-medium text-[#8d8d8d]">25 أبريل 2024 - 09:30 ص</span>} />
          <SettingRow title="نشاط تسجيل الدخول" subtitle="تفعيل طبقة أمان إضافية" icon={<SmallIcon className="h-[25px] w-[25px]"><path d="M21 2 11 12" /><path d="M15 2h6v6" /><path d="M7 14a5 5 0 1 0 3 9 5 5 0 0 0-3-9Z" /></SmallIcon>} left={<span className="text-[17px] font-medium text-[#8d8d8d]">عرض عمليات تسجيل الدخول الأخيرة</span>} />
        </div>
      </section>

      <section className="mt-[31px] rounded-[18px] border border-[#e8ebf1] bg-white px-[30px] py-[42px] shadow-[0_4px_10px_rgba(15,23,42,0.12)]">
        <h2 className="m-0 text-right text-[27px] font-extrabold">التفضيلات</h2>
        <div className="mt-[44px] space-y-[22px]">
          <SettingRow title="اللغة" icon={<SmallIcon className="h-[25px] w-[25px]"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></SmallIcon>} left={<span className="text-[17px] font-medium text-[#8d8d8d]">العربية</span>} />
          <SettingRow title="تفعيل الإشعارات" icon={<SmallIcon className="h-[25px] w-[25px]"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></SmallIcon>} left={<Toggle />} />
        </div>
      </section>

      <section className="mt-[31px] rounded-[18px] border border-[#e8ebf1] bg-white px-[30px] py-[42px] shadow-[0_4px_10px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between">
          <button type="button" className="flex h-[48px] w-[178px] items-center justify-center gap-[16px] rounded-[7px] bg-[#075bbf] text-[18px] font-extrabold text-white">
            <span>إضافة مستخدم</span>
            <span className="text-[30px] leading-none">+</span>
          </button>
          <h2 className="m-0 text-right text-[27px] font-extrabold">إدارة المستخدمين والصلاحيات</h2>
        </div>
        <div className="mt-[42px] grid grid-cols-2 gap-[34px]">
          {staffCards.map((staff) => (
            <StaffCard key={staff.id} staff={staff} />
          ))}
        </div>
      </section>
    </section>
  );
}

export default ProfilePage;
