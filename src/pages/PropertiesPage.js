import { iconFor } from '../components/Icon';
import PropertyCard from '../components/cards/PropertyCard';
import { properties } from '../data/dashboardData';

function PropertiesPage() {
  return (
    <>
      <div className="mb-16 flex items-start justify-between">
        <div className="space-y-12">
          <button className="rounded-[12px] bg-[#075bbf] px-10 py-5 text-[24px] font-bold text-white" type="button">+ أضف عقار جديد</button>
          <button className="flex items-center gap-5 rounded-[18px] bg-[#075bbf] px-14 py-5 text-[25px] font-bold text-white" type="button">↻ إعادة تعيين</button>
          <div className="inline-flex rounded-full border border-[#eceff4] p-3">
            <button className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#e8f1fb] text-[#075bbf]" type="button">{iconFor('grid')}</button>
            <button className="flex h-[72px] w-[72px] items-center justify-center rounded-full text-[#c9c9c9]" type="button">{iconFor('building')}</button>
          </div>
        </div>
        <div className="flex-1 pr-20 text-right">
          <h1 className="mb-16 text-[36px] font-medium">جميع العقارات</h1>
          <div className="grid gap-10 xl:grid-cols-3">
            <label>
              <span className="mb-6 block text-[25px] font-medium">البحث</span>
              <div className="relative">
                <input placeholder="إبحث بالاسم أو الموقع ..." className="h-[72px] w-full rounded-[18px] border border-[#e0e2e8] px-14 text-[20px] outline-none placeholder:text-[#c9c9c9]" />
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#c9c9c9]">{iconFor('search')}</span>
              </div>
            </label>
            <label>
              <span className="mb-6 block text-[25px] font-medium">الحالة</span>
              <select className="h-[72px] w-full rounded-[18px] border border-[#e0e2e8] px-8 text-[20px] outline-none"><option>جميع الحالات</option></select>
            </label>
            <label>
              <span className="mb-6 block text-[25px] font-medium">نوع العقار</span>
              <select className="h-[72px] w-full rounded-[18px] border border-[#e0e2e8] px-8 text-[20px] outline-none"><option>جميع العقارات</option></select>
            </label>
          </div>
          <p className="mt-16 text-[27px] font-bold">عدد العقارات: 22</p>
        </div>
      </div>

      <section className="grid gap-10 xl:grid-cols-3">
        {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
      </section>
      <div className="mt-14 flex justify-center gap-5 text-[21px]">
        {['›', '1', '2', '3', '.....', '15', '16', '‹'].map((item) => (
          <button key={item} className={`h-[64px] min-w-[64px] rounded-[12px] border border-[#e7e9ef] px-4 ${item === '1' ? 'bg-[#075bbf] text-white' : 'bg-white'}`} type="button">{item}</button>
        ))}
      </div>
    </>
  );
}

export default PropertiesPage;
