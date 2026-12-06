import React from 'react';

interface ResortLogoProps {
  variant?: 'blue' | 'white';
  className?: string;
}

/**
 * Logo asset slot (logo-blue.svg / logo-white.svg placeholder).
 * Renders the circular crescent-P emblem + serif wordmark as a vector asset,
 * never retyped as HTML text, ready to be swapped with the final client SVG file.
 */
export const ResortLogo: React.FC<ResortLogoProps> = ({
  variant = 'blue',
  className = 'h-12 w-auto',
}) => {
  const fill = variant === 'white' ? '#FFFFFF' : '#1B2B66';
  const stroke = variant === 'white' ? '#FFFFFF' : '#1B2B66';

  return (
    <svg
      viewBox="0 0 220 94"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="New Panorama Resort"
      data-asset-slot={variant === 'white' ? 'logo-white.svg' : 'logo-blue.svg'}
    >
      {/* Circular emblem with stylized sweeping P cutout */}
      <circle cx="110" cy="24" r="18" fill={fill} />
      <path
        d="M104 12 C117 12, 124 21, 117 29 C112 34, 103 33, 100 28"
        stroke={variant === 'white' ? '#1B2B66' : '#FFFFFF'}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M101 8 L96 40"
        stroke={variant === 'white' ? '#1B2B66' : '#FFFFFF'}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Serif wordmark rendered as SVG paths/text lockup asset */}
      <text
        x="110"
        y="63"
        textAnchor="middle"
        fill={fill}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="20"
        fontWeight="600"
      >
        NEW PANORAMA
      </text>
      <line x1="36" y1="68" x2="184" y2="68" stroke={stroke} strokeWidth="0.9" opacity="0.85" />
      <text
        x="110"
        y="83"
        textAnchor="middle"
        fill={fill}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="10.5"
        fontWeight="500"
      >
        R  E  S  O  R  T
      </text>
    </svg>
  );
};
