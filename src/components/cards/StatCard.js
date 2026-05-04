import { iconFor } from '../Icon';

function StatCard({ item }) {
  return (
    <article className="rounded-[22px] border border-[#e6e8ee] bg-white p-6 shadow-[0_4px_0_rgba(0,0,0,0.10),0_10px_22px_rgba(15,23,42,0.04)]">
      <div className="mb-8 flex items-start justify-between">
        <span className="flex h-[62px] w-[62px] items-center justify-center rounded-[12px] bg-[#f1f1f5] text-black">
          {iconFor(item.icon)}
        </span>
        <span className={`rounded-full px-5 py-1.5 text-[16px] ${item.tone === 'green' ? 'bg-[#33c95f] text-black' : 'bg-[#ff3a45] text-white'}`}>{item.trend}</span>
      </div>
      <div className="text-right">
        <h3 className="text-[21px] font-extrabold text-[#333333]">{item.label}</h3>
        <div className="mt-6 flex items-end justify-between gap-5">
          <p className="max-w-[165px] text-[19px] leading-relaxed text-[#929292]">{item.helper}</p>
          <p className="text-[39px] font-extrabold text-black">{item.value}</p>
        </div>
      </div>
    </article>
  );
}

export default StatCard;
