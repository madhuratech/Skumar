export default function SkumarLogo({ variant = 'header' }) {
  const isCompact = variant === 'header';

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-md bg-pure-white px-2.5 py-1.5 shadow-sm border border-light-outline/60 ${
        isCompact ? 'h-12' : 'h-14'
      }`}
    >
      {/* Blue Circular 'S' Emblem with Red 'KUMAR' */}
      <svg
        viewBox="0 0 100 100"
        className={isCompact ? 'w-9 h-9 shrink-0' : 'w-11 h-11 shrink-0'}
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="46" fill="#2A7EC2" />
        {/* Stylized white S curves */}
        <path
          d="M72 28 C66 18, 34 16, 26 30 C21 38, 28 45, 50 48 C72 51, 79 58, 74 70 C66 84, 34 84, 24 70"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* White horizontal band for KUMAR */}
        <rect x="6" y="40" width="88" height="20" rx="3" fill="#FFFFFF" stroke="#2A7EC2" strokeWidth="2.5" />
        <text
          x="50"
          y="54.5"
          textAnchor="middle"
          fill="#C92228"
          fontFamily="Lato, Arial, sans-serif"
          fontWeight="900"
          fontSize="16"
          letterSpacing="0.5"
        >
          KUMAR
        </text>
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none select-none">
        <span className="text-[9px] font-bold text-text-dark tracking-tight text-right pr-1">
          Quality Since 1988
        </span>
        <div className="flex items-start">
          <span className="font-sans font-black text-[18px] sm:text-[20px] tracking-tight text-[#C92228] leading-none">
            S-KUMAR
          </span>
          <span className="text-[7px] font-bold text-text-dark ml-0.5 leading-none">TM</span>
        </div>
        <span className="text-[8.5px] font-bold text-text-dark tracking-[0.34em] leading-tight mt-0.5">
          MEDICAL
        </span>
      </div>
    </div>
  );
}
