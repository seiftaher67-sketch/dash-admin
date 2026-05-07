import { useState } from 'react';

function AuthIcon({ type, className = 'h-6 w-6' }) {
  const common = 'currentColor';

  if (type === 'mail') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={common} strokeWidth="2" className={className}>
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (type === 'lock') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={common} strokeWidth="2" className={className}>
        <path d="M7 11V8a5 5 0 0 1 10 0v3" />
        <path d="M6 11h12v10H6z" />
        <path d="M12 15v2" />
      </svg>
    );
  }

  if (type === 'user') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={common} strokeWidth="2" className={className}>
        <path d="M16 19a4 4 0 0 0-8 0" />
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      </svg>
    );
  }

  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={common} strokeWidth="2" className={className}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z" />
      </svg>
    );
  }

  if (type === 'mobile') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={common} strokeWidth="2" className={className}>
        <path d="M8 2h8v20H8z" />
        <path d="M11 18h2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={common} strokeWidth="2" className={className}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function Field({ label, placeholder, icon, type = 'text' }) {
  return (
    <label className="block text-right">
      <span className="mb-[14px] block text-[20px] font-medium text-black">{label}</span>
      <div className="flex h-[55px] items-center gap-[15px] rounded-[15px] border border-[#dedfe5] bg-white px-[20px] text-[#a7a7a7]">
        <AuthIcon type={icon} className="h-[23px] w-[23px] shrink-0 text-[#a8a8a8]" />
        <input
          type={type}
          className="min-w-0 flex-1 bg-transparent text-right text-[18px] font-medium text-black outline-none placeholder:text-[#a4a4a4]"
          placeholder={placeholder}
          dir="rtl"
        />
      </div>
    </label>
  );
}

function BackButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="absolute right-[24px] top-[23px] text-black" aria-label="رجوع">
      <AuthIcon className="h-[24px] w-[24px]" />
    </button>
  );
}

function LoginView({ onClose, onVerify, onRegister }) {
  return (
    <div className="relative w-full max-w-[520px] rounded-[22px] bg-white px-[28px] pb-[36px] pt-[78px] shadow-[0_18px_38px_rgba(15,23,42,0.10)]" dir="rtl">
      <BackButton onClick={onClose} />
      <div className="text-right">
        <h2 className="m-0 text-[23px] font-extrabold text-black">مرحباً بعودتك!</h2>
        <p className="mb-[36px] mt-[14px] text-[14px] font-medium text-[#9b9b9b]">سجل دخولك للوصول إلى حسابك واستمتع بتجربة الإدارة المميزة.</p>
      </div>

      <div className="space-y-[32px]">
        <Field label="البريد الإلكتروني" placeholder="أدخل بريدك الإلكتروني" icon="mail" type="email" />
        <Field label="كلمة المرور" placeholder="أدخل كلمة المرور الخاصة بك" icon="lock" type="password" />
      </div>

      <div className="mt-[17px] flex items-center justify-between">
        <a href="#forgot" onClick={(event) => { event.preventDefault(); onVerify(); }} className="text-[14px] font-medium text-[#075bbf] underline">هل نسيت كلمة المرور؟</a>
        <label className="flex items-center gap-[10px] text-[15px] font-medium text-black">
          <span>تذكرني</span>
          <input type="checkbox" className="h-[18px] w-[18px] accent-[#075bbf]" />
        </label>
      </div>

      <button type="button" onClick={onVerify} className="mt-[34px] h-[56px] w-full rounded-[14px] border-2 border-[#075bbf] bg-white text-[18px] font-extrabold text-[#075bbf]">
        تسجيل الدخول
      </button>

      <div className="my-[31px] flex items-center gap-[27px] text-[12px] font-medium text-[#d4d4d4]" dir="ltr">
        <span className="h-px flex-1 bg-[#dedede]" />
        <span>تسجيل الدخول باستخدام</span>
        <span className="h-px flex-1 bg-[#dedede]" />
      </div>

      <div className="flex items-center justify-center gap-[36px]" dir="ltr">
        {['G', 'f', '●'].map((item) => (
          <button key={item} type="button" className="grid h-[52px] w-[52px] place-items-center rounded-full border border-[#e2e2e2] bg-white text-[25px] font-bold text-[#075bbf] shadow-[0_3px_5px_rgba(15,23,42,0.22)]">
            {item}
          </button>
        ))}
      </div>

      <p className="mb-0 mt-[27px] text-center text-[15px] font-medium text-black">
        ليس لديك حساب؟{' '}
        <a href="#register" onClick={(event) => { event.preventDefault(); onRegister(); }} className="font-bold text-[#075bbf] underline">
          إنشاء حساب جديد
        </a>
      </p>
    </div>
  );
}

function RegisterView({ onBack, onVerify }) {
  return (
    <div className="relative w-full max-w-[540px] rounded-[22px] bg-white px-[32px] pb-[36px] pt-[86px] shadow-[0_18px_38px_rgba(15,23,42,0.10)]" dir="rtl">
      <BackButton onClick={onBack} />
      <div className="text-right">
        <h2 className="m-0 text-[23px] font-extrabold text-black">مرحباً بعودتك!</h2>
        <p className="mb-[34px] mt-[14px] text-[14px] font-medium text-[#9b9b9b]">أنشئ حساب الأدمن لإدارة المنصة والتحكم في الإعدادات</p>
      </div>

      <div className="space-y-[32px]">
        <Field label="الاسم الكامل (Admin Name)" placeholder="أدخل الاسم الكامل لمسؤول النظام" icon="user" />
        <Field label="البريد الإلكتروني" placeholder="أدخل بريدك الإلكتروني" icon="mail" type="email" />
        <Field label="رقم الهاتف" placeholder="أدخل رقم الهاتف" icon="phone" />
        <Field label="كلمة المرور" placeholder="أنشئ كلمة مرور قوية" icon="lock" type="password" />
      </div>

      <button type="button" onClick={onVerify} className="mt-[34px] h-[56px] w-full rounded-[14px] border-2 border-[#075bbf] bg-white text-[18px] font-extrabold text-[#075bbf]">
        إنشاء حساب
      </button>
    </div>
  );
}

function VerifyView({ onBack }) {
  return (
    <div className="relative w-full max-w-[640px] rounded-[22px] bg-white px-[36px] pb-[34px] pt-[96px] shadow-[0_18px_38px_rgba(15,23,42,0.10)]" dir="rtl">
      <BackButton onClick={onBack} />
      <div className="text-right">
        <h2 className="m-0 text-[26px] font-extrabold text-black">الرجاء إدخال رمز التحقق</h2>
        <p className="mb-[22px] mt-[30px] text-[18px] font-bold text-[#9b9b9b]">تم إرسال رمز التحقق إلى رقمك المسجل</p>
        <p className="mb-[28px] mt-0 text-center text-[26px] font-medium text-black" dir="ltr">+966 55 *** *** 212</p>
      </div>

      <div className="grid grid-cols-6 gap-[22px]" dir="ltr">
        {Array.from({ length: 6 }).map((_, index) => (
          <input
            key={index}
            maxLength={1}
            className="h-[68px] rounded-[8px] border border-[#eceef2] bg-[#fafafa] text-center text-[28px] font-bold outline-none focus:border-[#075bbf]"
          />
        ))}
      </div>

      <button type="button" className="mt-[23px] h-[66px] w-full rounded-[14px] border-2 border-[#075bbf] bg-white text-[22px] font-extrabold text-[#075bbf]">
        تحقيق
      </button>

      <div className="my-[26px] flex items-center gap-[19px] text-[20px] font-extrabold text-[#999]">
        <span className="h-px flex-1 bg-[#d9d9d9]" />
        <span>لم تصلك الرسالة بعد؟</span>
        <span className="text-black" dir="ltr">( 00 : 22 )</span>
        <span className="h-px flex-1 bg-[#d9d9d9]" />
      </div>

      <button type="button" className="flex h-[66px] w-full items-center justify-center gap-[28px] rounded-[14px] border-2 border-[#c9c9c9] bg-white text-[19px] font-extrabold text-[#c4c4c4]">
        <AuthIcon type="mobile" className="h-[30px] w-[30px] text-[#7d7d7d]" />
        <span>إعادة إرسال بواسطة الجوال</span>
      </button>

      <button type="button" className="mt-[22px] flex h-[66px] w-full items-center justify-center gap-[28px] rounded-[14px] border-2 border-[#8fe5a6] bg-white text-[19px] font-extrabold text-[#8fe5a6]">
        <span className="grid h-[28px] w-[28px] place-items-center rounded-full bg-[#8fe5a6] text-[17px] text-white">☎</span>
        <span>إرسال بواسطة الواتساب</span>
      </button>
    </div>
  );
}

function AuthModal({ onClose }) {
  const [view, setView] = useState('login');

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#dfeaf6] px-4 py-[32px]">
      {view === 'register' ? (
        <RegisterView onBack={() => setView('login')} onVerify={() => setView('verify-register')} />
      ) : view === 'verify-login' || view === 'verify-register' ? (
        <VerifyView onBack={() => setView(view === 'verify-register' ? 'register' : 'login')} />
      ) : (
        <LoginView onClose={onClose} onVerify={() => setView('verify-login')} onRegister={() => setView('register')} />
      )}
    </div>
  );
}

export default AuthModal;
