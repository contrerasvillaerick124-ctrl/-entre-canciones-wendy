import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

export function WatercolorEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  return (
    <svg className="envelope-art envelope-art--watercolor" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-watercolor-blush`}><stop stopColor="#f0d9dd" stopOpacity=".85" /><stop offset="1" stopColor="#f0d9dd" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-watercolor-lilac`}><stop stopColor="#d8c5df" stopOpacity=".8" /><stop offset="1" stopColor="#d8c5df" stopOpacity="0" /></radialGradient>
      </defs>
      <path className="envelope-shadow" d="M22 50 140 24l118 26v112H22Z" />
      <path className="envelope-body" d="M22 50 140 76l118-26v112H22Z" />
      <ellipse className="watercolor-wash watercolor-wash--pink" cx="66" cy="72" rx="47" ry="39" fill={`url(#${id}-watercolor-blush)`} />
      <ellipse className="watercolor-wash watercolor-wash--lilac" cx="213" cy="137" rx="53" ry="38" fill={`url(#${id}-watercolor-lilac)`} />
      <path className="watercolor-edge watercolor-edge--pink" d="M30 73q4-19 20-20 9-15 23-4 18-6 23 12 14 11 3 23-2 18-22 17-12 12-24 1-18 6-21-10-17-5-8-19Z" fill={`url(#${id}-watercolor-blush)`} />
      <path className="watercolor-edge watercolor-edge--lilac" d="M190 129q3-17 18-16 11-15 24-5 17-3 20 14 13 8 4 20-3 18-21 16-11 12-23 2-17 5-21-9-17-4-8-22Z" fill={`url(#${id}-watercolor-lilac)`} />
      <path className="envelope-side envelope-side--left" d="m22 50 118 72-118 40Z" />
      <path className="envelope-side envelope-side--right" d="m258 50-118 72 118 40Z" />
      <path className="envelope-pocket" d="m24 162 116-75 116 75" />
      <g className="watercolor-flower" transform="translate(140 101)">
        <ellipse className="watercolor-petal watercolor-petal--top" cy="-17" rx="12" ry="18" />
        <ellipse className="watercolor-petal watercolor-petal--right" cx="17" rx="18" ry="12" />
        <ellipse className="watercolor-petal watercolor-petal--bottom" cy="17" rx="12" ry="18" />
        <ellipse className="watercolor-petal watercolor-petal--left" cx="-17" rx="18" ry="12" />
        <circle className="watercolor-flower-center" r="7" />
      </g>
      <g className="envelope-flap-group">
        <path className="envelope-flap" d="M22 50 140 112 258 50 140 24Z" />
        <path className="envelope-flap-line" d="m37 51 103 51L243 51" />
        <g className="watercolor-seal">
          <circle cx="140" cy="83" r="14" />
          <circle cx="140" cy="83" r="4" />
        </g>
      </g>
      <path className="envelope-paper-preview" d="M58 54h164v82H58z" />
    </svg>
  );
}
