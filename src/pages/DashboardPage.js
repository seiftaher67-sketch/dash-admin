import { activities, properties, stats } from '../data/dashboardData';
import { iconFor } from '../components/Icon';
import StatCard from '../components/cards/StatCard';
import PropertyCard from '../components/cards/PropertyCard';
import PieChart from '../components/charts/PieChart';
import LineChart from '../components/charts/LineChart';

function WeeklyBars() {
  const bars = [8, 10, 8, 14];
  const labels = ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'];

  return (
    <div className="rounded-[16px] border border-[#e6e8ee] bg-white p-7 shadow-[0_4px_0_rgba(0,0,0,0.10)]">
      <div className="grid h-[310px] grid-cols-[44px_1fr] gap-3">
        <div className="flex flex-col justify-between pb-8 text-left text-[15px] text-[#4e5d69]">
          {[16, 14, 10, 8, 4, 2, 0].map((value) => <span key={value}>{value}</span>)}
        </div>
        <div className="relative border-b border-[#d9d9d9]">
          <div className="absolute inset-0 grid grid-rows-6">
            {Array.from({ length: 6 }).map((_, index) => <span key={index} className="border-t border-dashed border-[#d9d9d9]" />)}
          </div>
          <div className="absolute inset-0 grid grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => <span key={index} className="border-r border-dashed border-[#e1e1e1]" />)}
          </div>
          <div className="relative flex h-full items-end justify-around">
            {bars.map((height, index) => <div key={index} className="w-[58px] bg-[#2f7fdf]" style={{ height: `${height * 18}px` }} />)}
          </div>
        </div>
      </div>
      <div className="mr-[57px] mt-5 grid grid-cols-4 text-center text-[15px] text-[#333]">
        {labels.map((label) => <span key={label}>{label}</span>)}
      </div>
    </div>
  );
}

function DashboardPage({ goProperties }) {
  return (
    <>
      <div className="mb-14 flex items-center justify-between">
        <h1 className="text-[31px] font-medium"><span className="text-[#9a9a9a]">هلا !</span> فيصل الحربي</h1>
        <button className="rounded-[8px] bg-[#075bbf] px-8 py-4 text-[20px] font-bold text-white" type="button">+ أضف عقار جديد</button>
      </div>

      <section className="grid gap-16 xl:grid-cols-4">
        {stats.slice(0, 4).map((item) => <StatCard key={item.label} item={item} />)}
      </section>
      <section className="mt-8 grid gap-16 xl:grid-cols-4">
        {stats.slice(4).map((item) => <StatCard key={item.label} item={item} />)}
      </section>

      <section className="mt-16 grid gap-12 [direction:ltr] xl:grid-cols-[440px_minmax(0,1fr)]">
        <div dir="rtl">
          <h2 className="mb-8 text-center text-[24px] font-extrabold">حالة العقارات</h2>
          <PieChart />
        </div>
        <div dir="rtl">
          <div className="mb-8 flex items-center justify-between">
            <button type="button" onClick={goProperties} className="text-[19px] font-medium text-[#075bbf]">عرض الكل</button>
            <h2 className="text-[24px] font-extrabold">العقارات قيد الانتظار</h2>
          </div>
          <div className="space-y-7">
            {properties.slice(0, 2).map((property) => <PropertyCard key={property.id} property={property} compact />)}
          </div>
        </div>
      </section>

      <section className="mt-20 grid gap-6 [direction:ltr] xl:grid-cols-[420px_minmax(0,1fr)]">
        <div dir="rtl">
          <h2 className="mb-8 text-center text-[20px] font-bold">العقارات الجديدة (أسبوعياً)</h2>
          <WeeklyBars />
        </div>
        <div dir="rtl">
          <h2 className="mb-8 text-right text-[20px] font-bold">الإيرادات الشهرية</h2>
          <LineChart />
        </div>
      </section>

      <section className="mt-12 grid gap-6 [direction:ltr] xl:grid-cols-[420px_minmax(0,1fr)]">
        <div />
        <div dir="rtl">
          <h2 className="mb-8 text-right text-[20px] font-bold">النشاطات الأخيرة</h2>
          <div className="overflow-hidden rounded-[16px] border border-[#e6e8ee] bg-white">
            {activities.map((activity) => (
              <div key={activity.title + activity.time} className="grid min-h-[82px] grid-cols-[1fr_160px] items-center border-b border-[#eceff4] px-6 py-4 last:border-b-0">
                <div className="flex items-center justify-end gap-6 text-right">
                  <div>
                    <h3 className="text-[18px] font-bold">{activity.title}</h3>
                    <p className="mt-1 text-[15px] text-[#929292]">{activity.by}</p>
                  </div>
                  <span className={`flex h-12 w-12 items-center justify-center rounded-full ${activity.color === 'green' ? 'bg-[#e8faed] text-[#28bf54]' : activity.color === 'orange' ? 'bg-[#fff0e3] text-[#ff8a24]' : 'bg-[#e9f3ff] text-[#075bbf]'}`}>
                    {iconFor(activity.icon)}
                  </span>
                </div>
                <span className="text-[15px] text-[#929292]">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default DashboardPage;
