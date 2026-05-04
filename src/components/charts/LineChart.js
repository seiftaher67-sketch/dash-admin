function LineChart() {
  const points = [60, 42, 40, 68, 68, 50, 78, 60, 88, 86, 86, 92];
  const path = points.map((y, i) => `${i === 0 ? 'M' : 'L'} ${55 + i * 95} ${250 - y * 1.8}`).join(' ');

  return (
    <div className="rounded-[22px] border border-[#e6e8ee] bg-white p-7 shadow-[0_4px_0_rgba(0,0,0,0.10)]">
      <svg viewBox="0 0 1160 360" className="h-[300px] w-full">
        {Array.from({ length: 7 }).map((_, i) => <line key={`h-${i}`} x1="40" x2="1120" y1={40 + i * 45} y2={40 + i * 45} stroke="#d9d9d9" strokeDasharray="8 12" />)}
        {Array.from({ length: 12 }).map((_, i) => <line key={`v-${i}`} x1={55 + i * 95} x2={55 + i * 95} y1="25" y2="310" stroke="#d9d9d9" strokeDasharray="8 12" />)}
        <path d={path} fill="none" stroke="#2f7fdf" strokeWidth="5" />
        {points.map((y, i) => <circle key={i} cx={55 + i * 95} cy={250 - y * 1.8} r="12" fill="#2f7fdf" />)}
      </svg>
      <div className="grid grid-cols-12 text-center text-[16px] text-[#333]">
        {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].map((m) => <span key={m}>{m}</span>)}
      </div>
    </div>
  );
}

export default LineChart;
