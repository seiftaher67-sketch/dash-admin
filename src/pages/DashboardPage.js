import { activities, properties, stats } from '../data/dashboardData';
import { iconFor } from '../components/Icon';
import StatCard from '../components/cards/StatCard';
import PropertyCard from '../components/cards/PropertyCard';
import PieChart from '../components/charts/PieChart';
import LineChart from '../components/charts/LineChart';

function DashboardPage({ goProperties }) {
  return (
    <>
      <div className="mb-16 flex items-center justify-between">
        <button className="rounded-[12px] bg-[#075bbf] px-8 py-4 text-[22px] font-bold text-white" type="button">+ أضف عقار جديد</button>
        <h1 className="text-[33px] font-medium"><span className="text-[#9a9a9a]">هلا !</span> فيصل الحربي</h1>
      </div>

      <section className="grid gap-8 xl:grid-cols-4">
        {stats.slice(0, 4).map((item) => <StatCard key={item.label} item={item} />)}
      </section>
      <section className="mt-10 grid gap-8 xl:grid-cols-4">
        {stats.slice(4).map((item) => <StatCard key={item.label} item={item} />)}
      </section>

      <section className="mt-20 grid gap-12 xl:grid-cols-[440px_minmax(0,1fr)]">
        <div>
          <h2 className="mb-9 text-[27px] font-extrabold">حالة العقارات</h2>
          <PieChart />
        </div>
        <div>
          <div className="mb-9 flex items-center justify-between">
            <button type="button" onClick={goProperties} className="text-[22px] font-medium text-[#075bbf]">عرض الكل</button>
            <h2 className="text-[27px] font-extrabold">العقارات قيد الانتظار</h2>
          </div>
          <div className="space-y-7">
            {properties.slice(0, 2).map((property) => <PropertyCard key={property.id} property={property} compact />)}
          </div>
        </div>
      </section>

      <section className="mt-20 grid gap-12 xl:grid-cols-[440px_minmax(0,1fr)]">
        <div>
          <h2 className="mb-9 text-[27px] font-extrabold">العقارات الجديدة (أسبوعياً)</h2>
          <div className="rounded-[22px] border border-[#e6e8ee] bg-white p-8 shadow-[0_4px_0_rgba(0,0,0,0.10)]">
            <div className="flex h-[300px] items-end justify-around border-b border-[#ddd]">
              {[8, 10, 8, 14].map((h, index) => <div key={index} className="w-[58px] bg-[#2f7fdf]" style={{ height: `${h * 18}px` }} />)}
            </div>
            <div className="mt-6 grid grid-cols-4 text-center text-[18px]">
              {['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'].map((w) => <span key={w}>{w}</span>)}
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-9 text-[27px] font-extrabold">الإيرادات الشهرية</h2>
          <LineChart />
        </div>
      </section>

      <section className="mt-20">
        <h2 className="mb-9 text-[27px] font-extrabold">النشاطات الأخيرة</h2>
        <div className="overflow-hidden rounded-[22px] border border-[#e6e8ee] bg-white">
          {activities.map((activity) => (
            <div key={activity.title + activity.time} className="grid grid-cols-[1fr_160px] items-center border-b border-[#eceff4] p-6 last:border-b-0">
              <div className="flex items-center justify-end gap-6 text-right">
                <div>
                  <h3 className="text-[22px] font-bold">{activity.title}</h3>
                  <p className="mt-2 text-[17px] text-[#929292]">{activity.by}</p>
                </div>
                <span className={`flex h-14 w-14 items-center justify-center rounded-full ${activity.color === 'green' ? 'bg-[#e8faed] text-[#28bf54]' : activity.color === 'orange' ? 'bg-[#fff0e3] text-[#ff8a24]' : 'bg-[#e9f3ff] text-[#075bbf]'}`}>
                  {iconFor(activity.icon)}
                </span>
              </div>
              <span className="text-[17px] text-[#929292]">{activity.time}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default DashboardPage;
