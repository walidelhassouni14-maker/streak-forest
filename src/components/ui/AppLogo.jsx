export function AppLogo({ size = 32 }) {
  const s = size;
  const r = Math.round(s * 0.222);
  const sw = Math.max(2, Math.round(s * 0.094));

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={s}
      height={s}
      style={{ flexShrink: 0, display: 'block' }}
    >
      <rect width="512" height="512" rx={r * (512 / s)} fill="#080c08"/>
      <polyline
        points="108,262 210,364 404,152"
        fill="none"
        stroke="#f1f5f1"
        strokeWidth={sw * (512 / s)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="404" cy="152" r={sw * (512 / s) * 0.6} fill="#16a34a"/>
    </svg>
  );
}

export default AppLogo;
