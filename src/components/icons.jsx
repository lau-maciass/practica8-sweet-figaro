/** Iconos propios (marca del negocio e Instagram) que no están en Lucide. */

export function CatCupLogo({ size = 40, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="31" fill="currentColor" opacity="0.12" />
      {/* orejas de gato asomando sobre la taza */}
      <path d="M19 27 L22 15 L29 23 Z" fill="currentColor" />
      <path d="M45 27 L42 15 L35 23 Z" fill="currentColor" />
      <path d="M18 26 C18 20 46 20 46 26 Z" fill="currentColor" />
      {/* taza */}
      <path
        d="M14 27 H50 V36 C50 45 43 51 32 51 C21 51 14 45 14 36 Z"
        fill="currentColor"
      />
      <path
        d="M50 30 H53 C57 30 57 40 53 40 H49"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* ojitos */}
      <circle cx="26" cy="35" r="2.2" fill="var(--logo-eye, #fff8f0)" />
      <circle cx="38" cy="35" r="2.2" fill="var(--logo-eye, #fff8f0)" />
      <path
        d="M30 40 Q32 42 34 40"
        stroke="var(--logo-eye, #fff8f0)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function InstagramIcon({ size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function PawIcon({ size = 18, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <ellipse cx="6" cy="10" rx="2.2" ry="2.8" />
      <ellipse cx="10" cy="6" rx="2.2" ry="2.8" />
      <ellipse cx="14" cy="6" rx="2.2" ry="2.8" />
      <ellipse cx="18" cy="10" rx="2.2" ry="2.8" />
      <path d="M12 11c-3.2 0-6 3.6-6 6.2 0 1.8 1.4 2.8 3 2.8 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.6 0 3-1 3-2.8 0-2.6-2.8-6.2-6-6.2z" />
    </svg>
  )
}
