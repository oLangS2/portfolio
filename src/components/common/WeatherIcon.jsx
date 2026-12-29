const CLOUD =
  'M14.5 36a9 9 0 0 1-.8-17.96A12 12 0 0 1 36.6 21.2 7.5 7.5 0 0 1 36 36z';

// 색은 부모의 color를 따른다. 보조 요소는 같은 색을 옅게 쓴다
const Cloud = ({ move = 'translate(0 -6)', soft }) => (
  <path d={CLOUD} transform={move} fill="currentColor" opacity={soft ? 0.42 : 1} />
);

const Line = ({ d }) => (
  <path d={d} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.42" />
);

const icons = {
  sun: (
    <>
      <circle cx="24" cy="24" r="9" fill="currentColor" />
      <Line d="M24 6v3M24 39v3M6 24h3M39 24h3M11.3 11.3l2.1 2.1M34.6 34.6l2.1 2.1M11.3 36.7l2.1-2.1M34.6 13.4l2.1-2.1" />
    </>
  ),
  moon: (
    <>
      <path d="M27 7a17 17 0 1 0 14 24A15 15 0 0 1 27 7z" fill="currentColor" />
      <circle cx="37" cy="15" r="2.5" fill="currentColor" opacity="0.42" />
    </>
  ),
  'partly-cloudy': (
    <>
      <circle cx="33" cy="16" r="8.5" fill="currentColor" opacity="0.42" />
      <Cloud move="translate(-2 4)" />
    </>
  ),
  cloud: (
    <>
      <Cloud move="translate(15 -3) scale(.75)" soft />
      <Cloud move="translate(-3 4)" />
    </>
  ),
  fog: (
    <>
      <Cloud />
      <Line d="M12 36h24M18 42.5h12" />
    </>
  ),
  drizzle: (
    <>
      <Cloud />
      <Line d="M20 36l-1.5 4.5M30 36l-1.5 4.5" />
    </>
  ),
  rain: (
    <>
      <Cloud />
      <Line d="M16 36l-2 6M25 36l-2 6M34 36l-2 6" />
    </>
  ),
  snow: (
    <>
      <Cloud />
      <g fill="currentColor" opacity="0.42">
        <circle cx="15" cy="37" r="2.6" />
        <circle cx="24" cy="41" r="2.6" />
        <circle cx="33" cy="37" r="2.6" />
      </g>
    </>
  ),
  thunder: (
    <>
      <Cloud soft />
      <path d="M26 22l-9 12h6l-2 10 10-13h-6.5z" fill="currentColor" />
    </>
  ),
};

const WeatherIcon = ({ type, size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    {icons[type] ?? icons.cloud}
  </svg>
);

export default WeatherIcon;
