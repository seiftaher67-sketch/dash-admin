function LineChart() {
  const points = [320, 340, 341, 320, 308, 320, 340, 320, 320, 360, 380, 400];
  const yMin = 300;
  const yMax = 405;
  const x = (index) => 85 + index * 87;
  const y = (value) => 285 - ((value - yMin) / (yMax - yMin)) * 240;
  const path = points.map((value, index) => `${index === 0 ? 'M' : 'L'} ${x(index)} ${y(value)}`).join(' ');

  return (
    <div className="rounded-[22px] border border-[#e6e8ee] bg-white p-7 shadow-[0_4px_0_rgba(0,0,0,0.10)]">
      <svg viewBox="0 0 1120 360" className="h-[310px] w-full">
        {[400, 380, 360, 340, 320, 0].map((label, i) => {
          const yy = i === 5 ? 308 : 45 + i * 48;
          return (
            <g key={label}>
              <text x="22" y={yy + 6} className="fill-[#4e5d69] text-[16px]">{label.toLocaleString()}</text>
              <line x1="95" x2="1070" y1={yy} y2={yy} stroke="#d9d9d9" strokeDasharray="8 12" />
            </g>
          );
        })}
        {Array.from({ length: 12 }).map((_, i) => <line key={`v-${i}`} x1={x(i)} x2={x(i)} y1="42" y2="308" stroke="#d9d9d9" strokeDasharray="8 12" />)}
        <path d={path} fill="none" stroke="#2f7fdf" strokeWidth="4" />
        {points.map((value, i) => <circle key={i} cx={x(i)} cy={y(value)} r="10" fill="#2f7fdf" />)}
        <line x1="95" x2="1070" y1="308" y2="308" stroke="#d9d9d9" />
      </svg>
      <div className="grid grid-cols-12 text-center text-[15px] text-[#333]">
        {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'].map((m) => <span key={m}>{m}</span>)}
      </div>
    </div>
  );
}

export default LineChart;
