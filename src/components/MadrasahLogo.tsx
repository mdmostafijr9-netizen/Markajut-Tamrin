import {useState} from 'react';
import {MADRASAH_INFO} from '../data/madrasahData';

interface MadrasahLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export function MadrasahLogo({
  size = 'sm',
  variant = 'light',
}: MadrasahLogoProps) {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'sm'
      ? 'h-10 w-10'
      : size === 'md'
        ? 'h-14 w-14'
        : 'h-16 w-16';

  const frameStyle =
    variant === 'dark'
      ? 'border-primary-700 bg-primary-900 text-secondary-200'
      : 'border-primary-200 bg-primary-50 text-primary-800';

  if (MADRASAH_INFO.logoUrl && !imgError) {
    return (
      <img
        src={MADRASAH_INFO.logoUrl}
        alt="মারকাজুত তামরীন মাদরাসা লোগো"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${dimensions} shrink-0 rounded-full border border-gray-200 bg-white object-cover shadow-xs`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-dashed ${dimensions} ${frameStyle}`}
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-6 w-6"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 3L21.8 9.2L28.6 7.4L26.8 14.2L33 18L26.8 21.8L28.6 28.6L21.8 26.8L18 33L14.2 26.8L7.4 28.6L9.2 21.8L3 18L9.2 14.2L7.4 7.4L14.2 9.2L18 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="18"
          y="21"
          textAnchor="middle"
          fill="currentColor"
          fontSize="9"
          fontWeight="700"
        >
          MT
        </text>
      </svg>
    </span>
  );
}
