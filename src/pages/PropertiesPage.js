import { useState } from 'react';
import { iconFor } from '../components/Icon';
import PropertyCard from '../components/cards/PropertyCard';
import { properties } from '../data/dashboardData';

function FilterField({ label, children }) {
  return (
    <label className="block text-center">
      <span className="mb-5 block text-[24px] font-medium text-black">{label}</span>
      {children}
    </label>
  );
}

function TableRow({ property }) {
  return (
    <tr className="h-[195px] border-b border-[#e7e9ef] bg-white text-[22px]">
      <td className="px-7">
        <img src={property.image} alt={property.title} className="h-[155px] w-[190px] rounded-[14px] object-cover" />
      </td>
      <td className="px-7 font-medium text-black">{property.title}</td>
      <td className="px-7">
        <div className="flex items-center justify-center gap-5">
          <img src="/image/31.png" alt={property.owner} className="h-[70px] w-[70px] rounded-full object-cover" />
          <span className="font-medium text-black">{property.owner}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#075bbf] text-[16px] font-bold text-white">✓</span>
        </div>
      </td>
      <td className="px-7 text-[24px] font-bold text-[#8d8d8d]">{property.type}</td>
      <td className="px-7 text-center">
        <span className="block text-[24px] font-medium leading-none text-[#075bbf]">320,000</span>
        <span className="mt-3 block text-[22px] font-medium text-[#075bbf]">ريال</span>
      </td>
      <td className="px-7 font-medium text-black">القاهرة - التجمع الخامس</td>
      <td className="px-7">
        <span className="inline-flex items-center gap-4 rounded-full bg-[#e8faed] px-8 py-3 text-[20px] font-bold text-[#28bf54]">
          معتمد
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#28bf54] text-white">✓</span>
        </span>
      </td>
      <td className="px-7">
        <div className="flex items-center justify-center gap-10 text-[#075bbf]">
          <button type="button" className="text-[#ff3030]" title="حذف">{iconFor('trash', 'h-7 w-7')}</button>
          <button type="button" title="تعديل">{iconFor('edit', 'h-7 w-7')}</button>
          <button type="button" title="عرض">{iconFor('eye', 'h-7 w-7')}</button>
        </div>
      </td>
    </tr>
  );
}

function PendingPropertyCard({ property }) {
  return (
    <article className="grid min-h-[245px] grid-cols-[180px_minmax(0,1fr)_500px] overflow-hidden rounded-[22px] border border-[#e3e5ec] bg-white shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)] [direction:ltr]">
      <div className="flex flex-col items-start justify-between p-6" dir="rtl">
        <div>
          <span className="flex items-center gap-3 rounded-full bg-[#e8faed] px-7 py-2.5 text-[17px] font-bold text-[#28bf54]">
            معتمد
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#28bf54] text-white">✓</span>
          </span>
        </div>
        <div className="flex gap-8 text-[#075bbf]">
          <button type="button" className="text-[#ff3030]">{iconFor('trash', 'h-6 w-6')}</button>
          <button type="button" className="text-[27px] font-bold leading-none text-[#28bf54]">✓</button>
          <button type="button">{iconFor('eye', 'h-6 w-6')}</button>
        </div>
      </div>

      <div className="flex flex-col p-6 text-right" dir="rtl">
        <p className="text-[17px] font-bold text-[#8d8d8d]">{property.type}</p>
        <h3 className="mt-4 text-[25px] font-extrabold">{property.title}</h3>
        <p className="mt-6 flex items-center justify-start gap-3 text-[17px] font-bold text-[#075bbf]">
          {iconFor('pin', 'h-7 w-7')}
          {property.location}
        </p>
        <div className="mt-7 flex items-center gap-7 border-b border-[#e7e7e7] pb-6 text-[16px] text-[#4e5d69]">
          <span>عدد الغرف: <b>4</b></span>
          <span className="h-7 w-px bg-[#9a9a9a]" />
          <span>الحمامات: <b>3</b></span>
          <span className="h-7 w-px bg-[#9a9a9a]" />
          <span>المساحة: <b>92.86</b></span>
        </div>
        <p className="mt-auto text-left text-[27px] font-medium text-[#075bbf]">{property.price} ريال <span className="text-[18px]">/ شهريا</span></p>
      </div>

      <div className="relative h-full min-h-[245px] overflow-hidden" dir="rtl">
        <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
        <div className="absolute bottom-6 right-8 flex items-center gap-4 text-white">
          <span className="text-[24px] font-extrabold drop-shadow">{property.owner}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#075bbf]">✓</span>
        </div>
      </div>
    </article>
  );
}

function PropertiesPage() {
  const [viewMode, setViewMode] = useState('table');
  const [statusFilter, setStatusFilter] = useState('جميع الحالات');
  const [propertyType, setPropertyType] = useState('جميع العقارات');
  const isCardsView = viewMode === 'cards';
  const isPendingView = statusFilter === 'قيد الانتظار';

  if (isPendingView) {
    return (
      <>
        <div className="mb-14 mt-10 flex items-center justify-between">
          <h1 className="text-[36px] font-extrabold text-black">قيد الانتظار</h1>
          <button className="flex h-[64px] w-[240px] items-center justify-center gap-5 rounded-[9px] bg-[#075bbf] text-[23px] font-bold text-white" type="button">
            <span className="text-[36px] font-light leading-none">+</span>
            أضف عقار جديد
          </button>
        </div>

        <section className="mx-auto max-w-[1540px] space-y-9">
          {properties.slice(0, 4).map((property) => <PendingPropertyCard key={property.id} property={property} />)}
        </section>

        <div className="mt-12 flex justify-center gap-5 text-[19px]" dir="ltr">
          {['‹', '16', '15', '.....', '3', '2', '1'].map((item) => (
            <button key={item} className={`h-[54px] min-w-[54px] rounded-[10px] border border-[#e7e9ef] px-4 ${item === '1' ? 'bg-[#075bbf] text-white' : item === '‹' ? 'bg-white text-[#075bbf]' : 'bg-white text-[#222]'}`} type="button">{item}</button>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <section className="mb-12 grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div>
          <h1 className="mb-16 text-right text-[36px] font-medium text-black">جميع العقارات</h1>

          <div className="grid gap-10 [direction:ltr] xl:grid-cols-3">
            <FilterField label="نوع العقار">
              <div className="relative">
                <select
                  className="h-[72px] w-full appearance-none rounded-[18px] border border-[#e0e2e8] bg-white px-10 text-right text-[21px] font-medium text-[#333] outline-none"
                  dir="rtl"
                  value={propertyType}
                  onChange={(event) => setPropertyType(event.target.value)}
                >
                  <option>جميع العقارات</option>
                  <option>شقه</option>
                  <option>فيلا</option>
                  <option>غرف فندقية</option>
                  <option>شاليهات</option>
                  <option>استوديهات</option>
                </select>
                <span className="absolute left-7 top-1/2 -translate-y-1/2 text-[28px] text-[#222]">⌄</span>
              </div>
            </FilterField>

            <FilterField label="الحالة">
              <div className="relative">
                <select
                  className="h-[72px] w-full appearance-none rounded-[18px] border border-[#e0e2e8] bg-white px-10 text-right text-[21px] font-medium text-[#333] outline-none"
                  dir="rtl"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option>جميع الحالات</option>
                  <option>معتمد</option>
                  <option>مؤجر</option>
                  <option>قيد الانتظار</option>
                  <option>مرفوض</option>
                </select>
                <span className="absolute left-7 top-1/2 -translate-y-1/2 text-[28px] text-[#222]">⌄</span>
              </div>
            </FilterField>

            <FilterField label="البحث">
              <div className="relative">
                <input
                  placeholder="إبحث بالاسم أو الموقع ..."
                  className="h-[72px] w-full rounded-[18px] border border-[#e0e2e8] bg-white px-14 text-right text-[21px] outline-none placeholder:text-[#c9c9c9]"
                  dir="rtl"
                />
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-[#c9c9c9]">{iconFor('search', 'h-8 w-8')}</span>
              </div>
            </FilterField>
          </div>

          <p className="mt-16 text-right text-[28px] font-medium text-black">عدد العقارات: 22</p>
        </div>

        <div className="space-y-10 justify-self-end">
          <button className="flex h-[64px] w-[240px] items-center justify-center gap-5 rounded-[9px] bg-[#075bbf] text-[23px] font-bold text-white" type="button">
            <span className="text-[36px] font-light leading-none">+</span>
            أضف عقار جديد
          </button>

          <button className="flex h-[72px] w-[300px] items-center justify-center gap-6 rounded-[20px] bg-[#075bbf] text-[26px] font-bold text-white" type="button">
            <span className="text-[34px] font-light">↻</span>
            إعادة تعيين
          </button>

          <div className="inline-flex h-[92px] w-[214px] items-center justify-center gap-7 rounded-full border border-[#eceff4] bg-white [direction:ltr]">
            <button
              className={`flex h-[70px] w-[70px] items-center justify-center rounded-full ${isCardsView ? 'bg-[#e8f1fb] text-[#075bbf]' : 'text-[#c9c9c9]'}`}
              type="button"
              onClick={() => setViewMode('cards')}
              title="عرض البطاقات"
            >
              {iconFor('grid', 'h-9 w-9')}
            </button>
            <button
              className={`flex h-[70px] w-[70px] items-center justify-center rounded-full ${!isCardsView ? 'bg-[#e8f1fb] text-[#075bbf]' : 'text-[#c9c9c9]'}`}
              type="button"
              onClick={() => setViewMode('table')}
              title="عرض الجدول"
            >
              {iconFor('building', 'h-9 w-9')}
            </button>
          </div>
        </div>
      </section>

      {isCardsView ? (
        <>
          <section className="grid gap-10 xl:grid-cols-3">
            {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
          </section>
          <div className="mt-14 flex justify-center gap-5 text-[21px]">
            {['›', '1', '2', '3', '.....', '15', '16', '‹'].map((item) => (
              <button key={item} className={`h-[64px] min-w-[64px] rounded-[12px] border border-[#e7e9ef] px-4 ${item === '1' ? 'bg-[#075bbf] text-white' : 'bg-white text-[#222]'}`} type="button">{item}</button>
            ))}
          </div>
        </>
      ) : (
        <section className="overflow-hidden rounded-t-[30px] border border-[#eceff4] bg-white">
          <table className="w-full table-fixed border-collapse text-center">
            <thead>
              <tr className="h-[108px] bg-[#f0f1f6] text-[23px] font-medium text-[#8d8d8d]">
                <th className="w-[230px] px-7">صورة العقار</th>
                <th className="px-7">اسم العقار</th>
                <th className="px-7">المالك</th>
                <th className="w-[150px] px-7">نوع العقار</th>
                <th className="w-[160px] px-7">السعر</th>
                <th className="px-7">الموقع</th>
                <th className="w-[180px] px-7">الحالة</th>
                <th className="w-[220px] px-7">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {properties.slice(0, 4).map((property) => <TableRow key={property.id} property={property} />)}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}

export default PropertiesPage;
