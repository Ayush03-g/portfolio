export default function LogoMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ayush Garg monogram logo"
      className="logo-mark"
    >
      <rect width="64" height="64" rx="16" className="logo-bg" />
      <path
        d="M14 22V14H22M42 14H50V22M50 42V50H42M22 50H14V42"
        className="logo-brackets"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="32"
        y="39.5"
        textAnchor="middle"
        className="logo-text"
        fontFamily="'JetBrains Mono', monospace"
        fontWeight="700"
        fontSize="21"
      >
        AG
      </text>
      <circle cx="48" cy="18" r="2.8" className="logo-dot" />
    </svg>
  );
}
