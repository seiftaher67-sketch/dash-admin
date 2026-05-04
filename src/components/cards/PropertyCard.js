import { iconFor } from '../Icon';

function PropertyCard({ property, compact = false }) {
  if (compact) {
    return (
      <article className="grid min-h-[245px] grid-cols-[1fr_380px] overflow-hidden rounded-[22px] border border-[#e3e5ec] bg-white shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-[150px_minmax(0,1fr)] p-6 text-right">
          <div className="flex flex-col items-start justify-between">
            <span className="flex items-center gap-3 rounded-full bg-[#e8faed] px-7 py-2.5 text-[18px] font-bold text-[#28bf54]">
              معتمد
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#28bf54] text-white">✓</span>
            </span>
            <div className="flex gap-8 text-[#075bbf]">
              <button type="button" className="text-[#ff3030]">{iconFor('trash')}</button>
              <button type="button" className="text-[#28bf54]">✓</button>
              <button type="button">{iconFor('eye')}</button>
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-[20px] font-bold text-[#8d8d8d]">{property.type}</p>
            <h3 className="mt-5 text-[27px] font-extrabold">{property.title}</h3>
            <p className="mt-6 flex items-center justify-start gap-3 text-[19px] text-[#075bbf]">
              {iconFor('pin')}
              {property.location}
            </p>
            <div className="mt-7 flex items-center gap-8 border-b border-[#e7e7e7] pb-6 text-[17px] text-[#4e5d69]">
              <span>عدد الغرف: <b>4</b></span>
              <span className="h-6 w-px bg-[#9a9a9a]" />
              <span>الحمامات: <b>3</b></span>
              <span className="h-6 w-px bg-[#9a9a9a]" />
              <span>المساحة: <b>92.86</b></span>
            </div>
            <p className="mt-auto text-left text-[29px] font-medium text-[#075bbf]">{property.price} ريال <span className="text-[19px]">/ شهريا</span></p>
          </div>
        </div>

        <div className="relative h-full min-h-[245px] overflow-hidden">
          <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
          <div className="absolute bottom-5 right-8 flex items-center gap-4 text-white">
            <img src="/image/31.png" alt={property.owner} className="h-[68px] w-[68px] rounded-full object-cover" />
            <span className="text-[24px] font-extrabold drop-shadow">{property.owner}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#075bbf]">✓</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-[22px] border border-[#e3e5ec] bg-white shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)]">
      <div className="relative h-[240px] overflow-hidden">
        <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
        <span className="absolute right-6 top-6 flex items-center gap-3 rounded-full bg-[#e8faed] px-6 py-2.5 text-[17px] font-bold text-[#28bf54]">
          {property.status}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#28bf54] text-white">✓</span>
        </span>
        <div className="absolute bottom-5 right-8 flex items-center gap-4 text-white">
          <img src="/image/31.png" alt={property.owner} className="h-[68px] w-[68px] rounded-full object-cover" />
          <span className="text-[23px] font-extrabold drop-shadow">{property.owner}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#075bbf]">✓</span>
        </div>
      </div>
      <div className="p-6 text-right">
        <p className="text-[19px] font-bold text-[#8d8d8d]">{property.type}</p>
        <h3 className="mt-5 text-[26px] font-extrabold">{property.title}</h3>
        <p className="mt-6 flex items-center justify-start gap-3 text-[19px] text-[#075bbf]">
          {iconFor('pin')}
          {property.location}
        </p>
        <div className="mt-7 flex items-center justify-between border-b border-[#e7e7e7] pb-7 text-[17px] text-[#4e5d69]">
          <span>عدد الغرف: <b>4</b></span>
          <span className="h-6 w-px bg-[#9a9a9a]" />
          <span>الحمامات: <b>3</b></span>
          <span className="h-6 w-px bg-[#9a9a9a]" />
          <span>المساحة: <b>92.86</b></span>
        </div>
        <div className="mt-7 flex items-center justify-between">
          <div className="flex gap-8 text-[#075bbf]">
            <button type="button" className="text-[#ff3030]">{iconFor('trash')}</button>
            <button type="button">{iconFor('edit')}</button>
            <button type="button">{iconFor('eye')}</button>
          </div>
          <p className="text-left text-[29px] font-medium text-[#075bbf]">{property.price} ريال <span className="text-[19px]">/ شهريا</span></p>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
