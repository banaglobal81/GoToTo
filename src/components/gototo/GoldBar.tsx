export function GoldBar() {
  return (
    <svg
      viewBox="0 0 520 200"
      fill="none"
      className="h-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[520px]"
    >
      <defs>
        <linearGradient id="barTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F3D678" />
          <stop offset="0.5" stopColor="#E4BC4B" />
          <stop offset="1" stopColor="#C89B2B" />
        </linearGradient>
        <linearGradient id="barFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9A927" />
          <stop offset="1" stopColor="#8C6A10" />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="186" rx="230" ry="12" fill="rgba(0,0,0,0.45)" />
      <polygon points="90,80 430,80 470,130 50,130" fill="url(#barTop)" />
      <polygon points="50,130 470,130 470,178 50,178" fill="url(#barFront)" />
      <text
        x="260"
        y="112"
        textAnchor="middle"
        fontFamily="Chakra Petch, sans-serif"
        fontSize="17"
        fontWeight="700"
        letterSpacing="3"
        fill="#6E520B"
      >
        GOTOTO · FINE GOLD 999.9
      </text>
      <text
        x="260"
        y="162"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="13"
        letterSpacing="2"
        fill="#F3D678"
      >
        1 TOKEN = 1 GRAM · SERIAL GT-000001
      </text>
    </svg>
  );
}
