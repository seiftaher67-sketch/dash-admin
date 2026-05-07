import { iconFor } from '../Icon';

function PropertyCard({ property, compact = false }) {
  if (compact) {
    return (
      <article className="grid min-h-[205px] grid-cols-[1fr_348px] overflow-hidden rounded-[22px] border border-[#e3e5ec] bg-white shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-[130px_minmax(0,1fr)] p-5 text-right">
          <div className="flex flex-col items-start justify-between">
            <span className="flex items-center gap-3 rounded-full bg-[#e8faed] px-6 py-2 text-[15px] font-bold text-[#28bf54]">
              معتمد
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#28bf54] text-white">✓</span>
            </span>
            <div className="flex gap-7 text-[#075bbf]">
              <button type="button" className="text-[#ff3030]">{iconFor('trash')}</button>
              <button type="button" className="text-[#28bf54]">✓</button>
              <button type="button">{iconFor('eye')}</button>
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-[16px] font-bold text-[#8d8d8d]">{property.type}</p>
            <h3 className="mt-4 text-[23px] font-extrabold">{property.title}</h3>
            <p className="mt-5 flex items-center justify-start gap-3 text-[15px] font-bold text-[#075bbf]">
              {iconFor('pin')}
              {property.location}
            </p>
            <div className="mt-6 flex items-center gap-5 border-b border-[#e7e7e7] pb-5 text-[14px] text-[#4e5d69]">
              <span>عدد الغرف: <b>4</b></span>
              <span className="h-5 w-px bg-[#9a9a9a]" />
              <span>الحمامات: <b>3</b></span>
              <span className="h-5 w-px bg-[#9a9a9a]" />
              <span>المساحة: <b>92.86</b></span>
            </div>
            <p className="mt-auto text-left text-[24px] font-medium text-[#075bbf]">{property.price} ريال <span className="text-[16px]">/ شهريا</span></p>
          </div>
        </div>

        <div className="relative h-full min-h-[205px] overflow-hidden">
          <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
          <div className="absolute bottom-5 right-7 flex items-center gap-3 text-white">
            <img src="/image/31.png" alt={property.owner} className="h-[54px] w-[54px] rounded-full object-cover" />
            <span className="text-[21px] font-extrabold drop-shadow">{property.owner}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#075bbf]">✓</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-[22px] border border-[#e3e5ec] bg-white shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)]">
      <div className="relative h-[220px] overflow-hidden">
        <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
        <span className="absolute right-5 top-5 flex items-center gap-3 rounded-full bg-[#e8faed] px-5 py-2 text-[15px] font-bold text-[#28bf54]">
          {property.status}
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#28bf54] text-white">✓</span>
        </span>
        <div className="absolute bottom-5 right-6 flex items-center gap-3 text-white">
          <img src="/image/31.png" alt={property.owner} className="h-[58px] w-[58px] rounded-full object-cover" />
          <span className="text-[20px] font-extrabold drop-shadow">{property.owner}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#075bbf]">✓</span>
        </div>
      </div>
      <div className="p-5 text-right">
        <p className="text-[16px] font-bold text-[#8d8d8d]">{property.type}</p>
        <h3 className="mt-4 text-[23px] font-extrabold">{property.title}</h3>
        <p className="mt-5 flex items-center justify-start gap-3 text-[16px] font-bold text-[#075bbf]">
          {iconFor('pin')}
          {property.location}
        </p>
        <div className="mt-6 flex items-center justify-between border-b border-[#e7e7e7] pb-6 text-[14px] text-[#4e5d69]">
          <span>عدد الغرف: <b>4</b></span>
          <span className="h-5 w-px bg-[#9a9a9a]" />
          <span>الحمامات: <b>3</b></span>
          <span className="h-5 w-px bg-[#9a9a9a]" />
          <span>المساحة: <b>92.86</b></span>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-7 text-[#075bbf]">
            <button type="button" className="text-[#ff3030]">{iconFor('trash')}</button>
            <button type="button">{iconFor('edit')}</button>
            <button type="button">{iconFor('eye')}</button>
          </div>
          <p className="text-left text-[24px] font-medium text-[#075bbf]">{property.price} ريال <span className="text-[16px]">/ شهريا</span></p>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
