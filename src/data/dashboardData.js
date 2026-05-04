export const menuItems = [
  { id: 'dashboard', label: 'الرئيسية', icon: 'grid' },
  { id: 'properties', label: 'العقارات', icon: 'building' },
  { id: 'owners', label: 'الملاك', icon: 'owner' },
  { id: 'tenants', label: 'المستأجرين', icon: 'users' },
  { id: 'bookings', label: 'الحجوزات', icon: 'doc' },
  { id: 'payments', label: 'المدفوعات', icon: 'card' },
  { id: 'messages', label: 'الرسائل', icon: 'chat' },
];

export const stats = [
  { label: 'إجمالي العقارات', value: '247', helper: 'عقار مقابل الشهر الماضي', trend: '12 + ↗', tone: 'green', icon: 'building' },
  { label: 'عقارات قيد المراجعة', value: '18', helper: 'عقار مقابل الشهر الماضي', trend: '12 - ↘', tone: 'red', icon: 'clock' },
  { label: 'إجمالي الملاك', value: '89', helper: 'مالك مقابل الشهر الماضي', trend: '12 + ↗', tone: 'green', icon: 'owner' },
  { label: 'إجمالي المستأجرين', value: '156', helper: 'مستأجر مقابل الشهر الماضي', trend: '12 + ↗', tone: 'green', icon: 'users' },
  { label: 'الإيرادات الشهرية', value: '485,000', helper: 'ريال سعودي مقابل الشهر الماضي', trend: '15 % + ↗', tone: 'green', icon: 'card' },
  { label: 'العقود النشطة', value: '134', helper: 'عقار مقابل الشهر الماضي', trend: '7 + ↗', tone: 'green', icon: 'doc' },
  { label: 'طلبات الصيانة', value: '23', helper: 'عقار مقابل الشهر الماضي', trend: '5 - ↘', tone: 'red', icon: 'tools' },
];

export const properties = Array.from({ length: 6 }).map((_, index) => ({
  id: index + 1,
  title: 'شقة سكنية',
  type: 'شقه',
  location: 'مدينة نصر - الحي العاشر',
  image: '/image/1.jpg',
  status: 'معتمد',
  owner: 'أحمد محمد السعيد',
  price: '22,000',
}));

export const activities = [
  { title: 'تم إضافة عقار جديد في مدينة الرياض', by: 'بواسطة: المالك - أحمد خالد', time: 'منذ 53 دقيقة', color: 'blue', icon: 'building' },
  { title: 'دفعة إيجار بقيمة 3500 ريال تم تسجيلها', by: 'بواسطة: المستأجر - محمد علي', time: 'منذ 2 ساعة', color: 'green', icon: 'card' },
  { title: 'إنشاء عقد إيجار جديد لعقار شقة رقم 12', by: 'بواسطة: المالك - سارة عبدالعزيز', time: 'منذ 2 ساعة', color: 'blue', icon: 'doc' },
  { title: 'طلب صيانة: مشكلة في الكهرباء', by: 'بواسطة: المستأجر - هيثم', time: 'منذ 5 ساعة', color: 'orange', icon: 'tools' },
  { title: 'دفعة إيجار بقيمة 3500 ريال تم تسجيلها', by: 'بواسطة: المستأجر - محمد علي', time: 'منذ 2 ساعة', color: 'green', icon: 'card' },
];
