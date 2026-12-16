import React from 'react';

export const TpIllustration: React.FC<{ tpIndex: number; className?: string }> = ({
  tpIndex,
  className = 'w-14 h-14',
}) => {
  switch (tpIndex) {
    case 0:
      // TP 1: Magnifying glass + guitar note + smiling sun
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#BAE6FD" />
          <circle cx="45" cy="18" r="10" fill="#FDE047" stroke="#EA580C" strokeWidth="2" />
          <path d="M12 22 C16 14, 24 14, 26 22" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="26" cy="30" r="14" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3.5" />
          <line x1="36" y1="40" x2="50" y2="54" stroke="#0369A1" strokeWidth="6" strokeLinecap="round" />
          <circle cx="24" cy="33" r="4" fill="#F59E0B" />
          <line x1="28" y1="33" x2="28" y2="21" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M28 21 L34 23" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 1:
      // TP 2: Rainbow Xylophone + Flashlight Beam
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <rect x="10" y="34" width="7" height="20" rx="3" fill="#EF4444" />
          <rect x="19" y="36" width="7" height="18" rx="3" fill="#F59E0B" />
          <rect x="28" y="38" width="7" height="16" rx="3" fill="#10B981" />
          <rect x="37" y="40" width="7" height="14" rx="3" fill="#0EA5E9" />
          <rect x="46" y="42" width="7" height="12" rx="3" fill="#8B5CF6" />
          <polygon points="28,16 54,8 54,28 28,22" fill="#FDE047" opacity="0.9" />
          <rect x="10" y="15" width="16" height="9" rx="3" fill="#0284C7" stroke="#075985" strokeWidth="1.5" />
          <polygon points="26,15 31,12 31,26 26,24" fill="#F97316" />
        </svg>
      );
    case 2:
      // TP 3: Lightning bolt + Rainbow arc
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#E0E7FF" />
          <path d="M12 46 A20 20 0 0 1 52 46" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          <path d="M16 46 A16 16 0 0 1 48 46" fill="none" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 46 A12 12 0 0 1 44 46" fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
          <path d="M16 25 C12 25, 10 21, 13 17 C15 13, 21 13, 24 15 C28 10, 36 10, 39 15 C44 14, 49 18, 47 23 C46 25, 43 26, 40 26 Z" fill="#64748B" />
          <polygon points="33,22 25,35 31,35 28,46 40,31 33,31" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      // TP 4: Happy Team Friends + Star
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#D1FAE5" />
          <circle cx="20" cy="24" r="8" fill="#FBBF24" stroke="#92400E" strokeWidth="1.8" />
          <path d="M10 48 C10 38, 30 38, 30 48 Z" fill="#0EA5E9" />
          <circle cx="44" cy="24" r="8" fill="#FB923C" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M34 48 C34 38, 54 38, 54 48 Z" fill="#10B981" />
          <polygon points="32,8 34.5,14 41,14.5 36,18.5 37.5,25 32,21.5 26.5,25 28,18.5 23,14.5 29.5,14" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.4" />
        </svg>
      );
    default:
      // TP 5: Presentation Board + Trophy
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#FFE4E6" />
          <rect x="10" y="14" width="44" height="30" rx="5" fill="#065F46" stroke="#B45309" strokeWidth="3.5" />
          <path d="M16 32 Q23 22 30 32 T44 32" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 24 Q24 16 32 24 T48 24" fill="none" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="44" x2="18" y2="55" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="42" y1="44" x2="46" y2="55" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
};

export const RoleAvatarIllustration: React.FC<{
  role: string;
  className?: string;
}> = ({ role, className = 'w-11 h-11' }) => {
  if (role.includes('Ketua')) {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <rect width="48" height="48" rx="12" fill="#FEF3C7" />
        <polygon points="24,8 28,18 39,19 31,26 33,37 24,31 15,37 17,26 9,19 20,18" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
      </svg>
    );
  }
  if (role.includes('Pengamat')) {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <rect width="48" height="48" rx="12" fill="#E0F2FE" />
        <circle cx="21" cy="21" r="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
        <line x1="28" y1="28" x2="38" y2="38" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="21" cy="21" r="4" fill="#38BDF8" />
      </svg>
    );
  }
  if (role.includes('Pencatat')) {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <rect width="48" height="48" rx="12" fill="#D1FAE5" />
        <rect x="11" y="10" width="22" height="28" rx="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
        <line x1="16" y1="18" x2="28" y2="18" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="28" y2="24" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="16" y1="30" x2="24" y2="30" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="31,34 39,20 42,22 34,36" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#FFE4E6" />
      <polygon points="12,21 28,13 28,35 12,27" fill="#FB7185" stroke="#BE123C" strokeWidth="2" strokeLinejoin="round" />
      <rect x="28" y="12" width="4" height="24" rx="2" fill="#F43F5E" />
      <path d="M35 19 C38 22, 38 26, 35 29" fill="none" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="13" y="27" width="5" height="9" rx="2" fill="#9F1239" />
    </svg>
  );
};

export const CaseDetectiveIllustration: React.FC<{
  index: number;
  className?: string;
}> = ({ index, className = 'w-14 h-14' }) => {
  if (index === 0) {
    // Astronaut & Moon vacuum
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#1E1B4B" />
        <circle cx="14" cy="14" r="2" fill="#FDE047" />
        <circle cx="50" cy="18" r="1.8" fill="#FFFFFF" />
        <circle cx="32" cy="34" r="16" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
        <rect x="23" y="26" width="18" height="12" rx="5" fill="#0EA5E9" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="52" cy="12" r="5" fill="#FACC15" />
      </svg>
    );
  }
  if (index === 1) {
    // School bell & flashlight
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#E0F2FE" />
        <path d="M14 34 C14 23, 17 18, 23 18 C29 18, 32 23, 32 34 L35 38 L11 38 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
        <path d="M7 22 C4 26, 4 30, 7 34" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="36,36 56,28 56,48 36,42" fill="#FEF08A" />
        <rect x="26" y="36" width="11" height="7" rx="2" fill="#0EA5E9" />
      </svg>
    );
  }
  return (
    // Hall / Acoustic foam curtain
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#FCE7F3" />
      <rect x="10" y="14" width="12" height="38" rx="4" fill="#E11D48" />
      <rect x="42" y="14" width="12" height="38" rx="4" fill="#E11D48" />
      <path d="M26 24 C30 20, 34 20, 38 24" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 32 C29 27, 35 27, 40 32" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="43" r="5" fill="#F59E0B" />
    </svg>
  );
};
