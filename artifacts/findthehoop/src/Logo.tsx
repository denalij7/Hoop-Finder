export function Logo({ size = 36, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size * 1.2} viewBox="0 0 64 80" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="pinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff8a3d" />
            <stop offset="100%" stopColor="#e0521a" />
          </linearGradient>
          <radialGradient id="ballGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffb37a" />
            <stop offset="100%" stopColor="#e85a14" />
          </radialGradient>
        </defs>
        <path d="M32 78 C32 78 4 50 4 28 A28 28 0 1 1 60 28 C60 50 32 78 32 78 Z" fill="url(#pinGrad)" stroke="#0c1729" strokeWidth="3" strokeLinejoin="round"/>
        <circle cx="32" cy="28" r="16" fill="url(#ballGrad)" stroke="#0c1729" strokeWidth="2.5" />
        <path d="M16 28 L48 28" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M32 12 L32 44" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M21 15 Q32 28 21 41" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M43 15 Q32 28 43 41" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>
      {withText && (
        <div className="flex flex-col leading-none">
          <span className="text-[10px] tracking-[0.18em] font-semibold text-orange-500 uppercase">Find</span>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight uppercase text-white">TheHoop</span>
        </div>
      )}
    </div>
  );
}

export function LogoDark({ size = 36, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size * 1.2} viewBox="0 0 64 80" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
          <linearGradient id="pinGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff8a3d" />
            <stop offset="100%" stopColor="#e0521a" />
          </linearGradient>
          <radialGradient id="ballGrad2" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffb37a" />
            <stop offset="100%" stopColor="#e85a14" />
          </radialGradient>
        </defs>
        <path d="M32 78 C32 78 4 50 4 28 A28 28 0 1 1 60 28 C60 50 32 78 32 78 Z" fill="url(#pinGrad2)" stroke="#0c1729" strokeWidth="3" strokeLinejoin="round"/>
        <circle cx="32" cy="28" r="16" fill="url(#ballGrad2)" stroke="#0c1729" strokeWidth="2.5" />
        <path d="M16 28 L48 28" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M32 12 L32 44" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M21 15 Q32 28 21 41" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M43 15 Q32 28 43 41" stroke="#0c1729" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>
      {withText && (
        <div className="flex flex-col leading-none">
          <span className="text-[10px] tracking-[0.18em] font-semibold text-orange-600 uppercase">Find</span>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight uppercase text-[#0c1729]">TheHoop</span>
        </div>
      )}
    </div>
  );
}
