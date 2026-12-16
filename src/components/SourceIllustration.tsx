import React from 'react';

interface SourceIllustrationProps {
  id: string;
  lit?: boolean;
  className?: string;
}

export const SourceIllustration: React.FC<SourceIllustrationProps> = ({
  id,
  lit = false,
  className = 'w-14 h-14',
}) => {
  switch (id) {
    case 'gitar':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#E0F2FE" />
          <line x1="39" y1="25" x2="52" y2="12" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <rect x="49" y="8" width="8" height="8" rx="2" transform="rotate(45 53 12)" fill="#B45309" />
          <circle cx="24" cy="40" r="14" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="33" cy="31" r="9" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="27" cy="37" r="5" fill="#451A03" />
          <line x1="20" y1="44" x2="50" y2="14" stroke="#FEF3C7" strokeWidth="1.2" />
          <path d="M12 22 C8 28, 8 34, 12 38" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M8 19 C3 27, 3 35, 8 41" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'matahari':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#FEF3C7" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="32"
              y1="10"
              x2="32"
              y2="4"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          <circle
            cx="32"
            cy="32"
            r="16"
            fill={lit ? '#FDE047' : '#FBBF24'}
            stroke="#EA580C"
            strokeWidth="2"
          />
          <circle cx="27" cy="29" r="1.8" fill="#7C2D12" />
          <circle cx="37" cy="29" r="1.8" fill="#7C2D12" />
          <path d="M27 35 Q32 40 37 35" fill="none" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'bel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#E0F2FE" />
          <path d="M20 42 C20 26, 24 18, 32 18 C40 18, 44 26, 44 42 L48 47 L16 47 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="14" r="3.5" fill="#92400E" />
          <circle cx="32" cy="50" r="4" fill="#D97706" />
          <path d="M12 24 C8 29, 8 36, 12 41" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M52 24 C56 29, 56 36, 52 41" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'senter':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#FEF3C7" />
          <polygon points="36,24 58,14 58,50 36,40" fill={lit ? '#FEF08A' : '#FDE047'} opacity="0.85" />
          <rect x="10" y="25" width="22" height="14" rx="4" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
          <polygon points="32,25 40,20 40,44 32,39" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <rect x="18" y="29" width="6" height="4" rx="1" fill="#FDE047" />
        </svg>
      );

    case 'gendang':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#FFE4E6" />
          <path d="M16 24 L20 50 L44 50 L48 24 Z" fill="#E11D48" stroke="#881337" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="32" cy="24" rx="16" ry="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <path d="M18 30 L24 48 M32 30 L32 48 M46 30 L40 48" stroke="#FBBF24" strokeWidth="2" />
          <path d="M22 14 C27 10, 37 10, 42 14" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'lilin':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#FFEDD5" />
          <ellipse cx="32" cy="52" rx="16" ry="4" fill="#92400E" />
          <rect x="24" y="28" width="16" height="23" rx="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <path d="M32 10 C37 17, 38 24, 32 27 C26 24, 27 17, 32 10 Z" fill="#F97316" />
          <path d="M32 15 C34.5 19, 35 23, 32 25 C29 23, 29.5 19, 32 15 Z" fill="#FEF08A" />
        </svg>
      );

    case 'peluit':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#DBEAFE" />
          <circle cx="24" cy="37" r="12" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="24" y="25" width="24" height="10" rx="3" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="24" cy="37" r="4" fill="#93C5FD" />
          <path d="M44 17 L50 11 M49 22 L56 20 M40 15 L41 8" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'kunang':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#1E293B" />
          <ellipse cx="34" cy="40" rx="10" ry="8" fill={lit ? '#D9F99D' : '#A3E635'} />
          <circle cx="24" cy="28" r="6" fill="#475569" />
          <ellipse cx="38" cy="25" rx="9" ry="5" transform="rotate(-20 38 25)" fill="#E2E8F0" opacity="0.85" />
          <ellipse cx="29" cy="21" rx="8" ry="4" transform="rotate(-45 29 21)" fill="#CBD5E1" opacity="0.75" />
          <path d="M21 23 L17 16 M25 22 L25 14" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'petir':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#E0E7FF" />
          <path d="M18 30 C13 30, 10 26, 12 21 C14 16, 20 15, 24 17 C27 12, 36 12, 40 17 C46 16, 52 21, 50 27 C49 30, 45 31, 41 31 Z" fill="#64748B" />
          <polygon points="34,27 25,41 32,41 28,55 42,37 34,37" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'api-unggun':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#FEF3C7" />
          <rect x="14" y="44" width="36" height="7" rx="3" transform="rotate(-12 32 47)" fill="#78350F" />
          <rect x="14" y="44" width="36" height="7" rx="3" transform="rotate(12 32 47)" fill="#92400E" />
          <path d="M32 12 C42 22, 45 34, 38 43 C34 45, 30 45, 26 43 C19 34, 22 22, 32 12 Z" fill="#F97316" />
          <path d="M32 22 C37 28, 38 35, 34 41 C32 42, 30 42, 28 41 C25 35, 27 28, 32 22 Z" fill="#FDE047" />
        </svg>
      );
  }
};
