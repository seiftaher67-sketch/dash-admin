function PieChart() {
  return (
    <div className="rounded-[22px] border border-[#e6e8ee] bg-white p-8 shadow-[0_4px_0_rgba(0,0,0,0.10)]">
      <div className="mx-auto h-[325px] w-[325px] rounded-full" style={{ background: 'conic-gradient(#075bbf 0 50%, #34c85a 50% 75%, #ff8a24 75% 90%, #ff3a45 90% 100%)' }} />
      <div className="mt-12 grid grid-cols-2 gap-x-16 gap-y-8 text-[21px] font-bold">
        {[
          ['مؤجرة', '#075bbf'],
          ['قيد الانتظار', '#ff8a24'],
          ['متاح', '#34c85a'],
          ['مرفوضة', '#ff3a45'],
        ].map(([label, color]) => (
          <div key={label} className="flex items-center justify-between">
            <span>{label}</span>
            <span className="h-6 w-6 rounded-full" style={{ backgroundColor: color }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PieChart;
