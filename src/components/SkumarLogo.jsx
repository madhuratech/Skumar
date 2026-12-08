export default function SkumarLogo({ variant = 'header' }) {
  const isCompact = variant === 'header';

  return (
    <div
      className={`inline-flex items-center gap-3 ${
        isCompact
          ? 'py-1'
          : 'rounded-md bg-pure-white px-3 py-2 shadow-sm border border-light-outline/60'
      }`}
    >
      {/* Blue Circular 'S' Emblem with Red 'KUMAR' */}
      <svg
        viewBox="0 0 100 100"
        className={isCompact ? 'w-11 h-11 shrink-0' : 'w-12 h-12 shrink-0'}
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="46" fill="#257BC4" />
        {/* Stylized white S curves */}
        <path
          d="M72 27 C65 17, 34 15, 26 29 C21 37, 29 44, 50 47 C71 50, 79 58, 74 71 C66 85, 34 85, 24 71"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* White horizontal band for KUMAR */}
        <rect x="4" y="39" width="92" height="22" rx="3" fill="#FFFFFF" stroke="#257BC4" strokeWidth="2.5" />
        <text
          x="50"
          y="55.5"
          textAnchor="middle"
          fill="#C92228"
          fontFamily="Lato, Arial, sans-serif"
          fontWeight="900"
          fontSize="17"
          letterSpacing="0.6"
        >
          KUMAR
        </text>
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col justify-center leading-none select-none">
        <span className="text-[9.5px] font-bold text-text-dark tracking-tight text-right pr-3 mb-0.5">
          Quality Since 1988
        </span>
        <div className="flex items-start">
          <span className="font-sans font-black text-[21px] sm:text-[23px] tracking-tight text-[#C92228] leading-none">
            S-KUMAR
          </span>
          <span className="text-[7.5px] font-bold text-text-dark ml-0.5 leading-none">TM</span>
        </div>
        <span className="text-[9px] font-bold text-text-dark tracking-[0.38em] leading-tight mt-1">
          MEDICAL
        </span>
      </div>
    </div>
  );
}
