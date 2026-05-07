import { iconFor } from '../Icon';

function StatCard({ item }) {
  return (
    <article className="min-h-[180px] rounded-[22px] border border-[#e6e8ee] bg-white p-5 shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)]">
      <div className="mb-7 flex items-start justify-between">
        <span className="flex h-[54px] w-[54px] items-center justify-center rounded-[10px] bg-[#f1f1f5] text-black">
          {iconFor(item.icon, 'h-8 w-8')}
        </span>
        <span className={`rounded-full px-4 py-1.5 text-[14px] font-bold leading-none ${item.tone === 'green' ? 'bg-[#33c95f] text-black' : 'bg-[#ff3a45] text-white'}`}>{item.trend}</span>
      </div>
      <div className="text-right">
        <h3 className="text-[18px] font-extrabold text-[#333333]">{item.label}</h3>
        <div className="mt-5 flex items-end justify-between gap-4">
          <p className="max-w-[145px] text-[16px] leading-relaxed text-[#929292]">{item.helper}</p>
          <p className="text-[31px] font-extrabold leading-none text-black">{item.value}</p>
        </div>
      </div>
    </article>
  );
}

export default StatCard;
