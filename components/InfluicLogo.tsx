import React from 'react';

interface InfluicLogoProps {
  className?: string;
  variant?: 'compact' | 'monumental' | 'footer';
}

const LOGO_SRC = '/assets/aistudio/image_5ecaeb6b.png';
const VIEWBOX_W = 1480;
const VIEWBOX_H = 260;

function LogoImageMask({ id }: { id: string }) {
  return (
    <mask id={id}>
      <image
        href={LOGO_SRC}
        x="-70"
        y="-175"
        width="1621"
        height="608"
        preserveAspectRatio="none"
      />
    </mask>
  );
}

export function InfluicLogo({
  className = '',
  variant = 'compact',
}: InfluicLogoProps) {
  if (variant === 'monumental') {
    return (
      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <LogoImageMask id="influicMonumentalImageMask" />
          <linearGradient id="influicMonumentalGrad" x1="0%" y1="15%" x2="100%" y2="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="62%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="90%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="influicMonumentalBottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
          </linearGradient>
          <mask id="influicMonumentalMask">
            <rect width={VIEWBOX_W} height={VIEWBOX_H} fill="url(#influicMonumentalBottomFade)" />
          </mask>
        </defs>
        <g mask="url(#influicMonumentalMask)">
          <rect
            width={VIEWBOX_W}
            height={VIEWBOX_H}
            fill="url(#influicMonumentalGrad)"
            mask="url(#influicMonumentalImageMask)"
          />
        </g>
      </svg>
    );
  }

  if (variant === 'footer') {
    return (
      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <LogoImageMask id="influicFooterImageMask" />
          <linearGradient id="influicFooterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect
          width={VIEWBOX_W}
          height={VIEWBOX_H}
          fill="url(#influicFooterGrad)"
          mask="url(#influicFooterImageMask)"
        />
      </svg>
    );
  }

  return (
    <svg
      width="136"
      height="24"
      viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <LogoImageMask id="influicCompactImageMask" />
      </defs>
      <rect
        width={VIEWBOX_W}
        height={VIEWBOX_H}
        fill="#FFFFFF"
        mask="url(#influicCompactImageMask)"
      />
    </svg>
  );
}
