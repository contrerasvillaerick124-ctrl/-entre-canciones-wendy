import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

export function LavenderEnvelopeArt({ abierta, titulo = '' }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  return (
    <svg className="envelope-art envelope-art--lavender" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs><linearGradient id={`${id}-kraft-paper`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eee2ce" /><stop offset=".55" stopColor="#e3d4bd" /><stop offset="1" stopColor="#d6c3a7" /></linearGradient></defs>
      <path className="envelope-shadow" d="M22 50 140 24l118 26v112H22Z" />
      <path className="envelope-body" d="M22 50 140 76l118-26v112H22Z" style={{ fill: `url(#${id}-kraft-paper)` }} />
      <path className="envelope-side envelope-side--left" d="m22 50 118 72-118 40Z" />
      <path className="envelope-side envelope-side--right" d="m258 50-118 72 118 40Z" />
      <path className="envelope-pocket" d="m24 162 116-75 116 75" />
      <g className="lavender-sprig" transform="translate(55 126) rotate(-8)">
        <g className="lavender-sprig-motion">
          <path className="lavender-stem" d="M0 33Q22 5 55-38" />
          <path className="lavender-leaf" d="M18 12Q2 5-5 1q13 0 22 6m9-17q-14-10-19-17 13 5 23 15m8-14q-6-13-6-21 8 10 9 19" />
          <g className="lavender-buds">
            <ellipse cx="47" cy="-29" rx="4" ry="8" transform="rotate(18 47 -29)" />
            <ellipse cx="55" cy="-36" rx="4" ry="8" transform="rotate(40 55 -36)" />
            <ellipse cx="62" cy="-42" rx="4" ry="8" transform="rotate(28 62 -42)" />
            <ellipse cx="42" cy="-39" rx="4" ry="8" transform="rotate(-20 42 -39)" />
            <ellipse cx="50" cy="-47" rx="4" ry="8" transform="rotate(8 50 -47)" />
            <ellipse cx="58" cy="-53" rx="4" ry="8" transform="rotate(30 58 -53)" />
          </g>
        </g>
      </g>
      <g className="lavender-tag">
        <path d="M189 114h50v27h-50l-9-13.5Z" />
        <circle cx="188" cy="127.5" r="2.5" />
        <path className="tag-string" d="M188 128q-15-13-24-22" />
        <text x="213" y="130" textAnchor="middle" textLength={42} lengthAdjust="spacingAndGlyphs" className="lavender-tag-title">{titulo}</text>
      </g>
      <g className="envelope-flap-group">
        <path className="envelope-flap" d="M22 50 140 112 258 50 140 24Z" />
        <path className="envelope-flap-line" d="m37 51 103 51L243 51" />
      </g>
      <path className="envelope-paper-preview" d="M58 54h164v82H58z" />
    </svg>
  );
}
