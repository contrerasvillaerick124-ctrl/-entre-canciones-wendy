import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

export function ClassicEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  return (
    <svg className="envelope-art envelope-art--classic" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-classic-paper`} x1="0" y1="0" x2="0.9" y2="1"><stop stopColor="#f7e7e4" /><stop offset="1" stopColor="#ebd3d0" /></linearGradient>
        <radialGradient id={`${id}-classic-wax`} cx="35%" cy="25%"><stop stopColor="#ddc9e1" /><stop offset="1" stopColor="#a88daf" /></radialGradient>
      </defs>
      <path className="envelope-shadow" d="M22 50 140 24l118 26v112H22Z" />
      <path className="envelope-body" d="M22 50 140 76l118-26v112H22Z" style={{ fill: `url(#${id}-classic-paper)` }} />
      <path className="envelope-side envelope-side--left" d="m22 50 118 72-118 40Z" />
      <path className="envelope-side envelope-side--right" d="m258 50-118 72 118 40Z" />
      <path className="envelope-pocket" d="m24 162 116-75 116 75" />
      <g className="seal-petals" aria-hidden="true">
        <ellipse className="seal-petal seal-petal--one" cx="122" cy="78" rx="3" ry="5" />
        <ellipse className="seal-petal seal-petal--two" cx="158" cy="82" rx="2.5" ry="4" />
        <ellipse className="seal-petal seal-petal--three" cx="133" cy="101" rx="2.5" ry="4" />
      </g>
      <g className="envelope-botanical" transform="translate(49 126)">
        <path d="M0 28Q17 9 27-15m-13 26Q-1 8-7-2m19 4Q26-7 27-15" />
        <ellipse cx="-5" cy="-4" rx="8" ry="3.5" transform="rotate(42 -5 -4)" />
        <ellipse cx="22" cy="2" rx="8" ry="3.5" transform="rotate(-38 22 2)" />
        <g className="petal-flower" transform="translate(28 -17)">
          <ellipse cy="-7" rx="4" ry="7" /><ellipse cy="7" rx="4" ry="7" />
          <ellipse cx="-7" rx="7" ry="4" /><ellipse cx="7" rx="7" ry="4" /><circle r="3" />
        </g>
        <g className="petal-flower petal-flower--white" transform="translate(3 11) scale(.76)">
          <ellipse cy="-7" rx="4" ry="7" /><ellipse cy="7" rx="4" ry="7" />
          <ellipse cx="-7" rx="7" ry="4" /><ellipse cx="7" rx="7" ry="4" /><circle r="3" />
        </g>
      </g>
      <g className="envelope-botanical envelope-botanical--right" transform="translate(231 126) scale(-1 1)">
        <path d="M0 28Q17 9 27-15m-13 26Q-1 8-7-2m19 4Q26-7 27-15" />
        <ellipse cx="-5" cy="-4" rx="8" ry="3.5" transform="rotate(42 -5 -4)" />
        <ellipse cx="22" cy="2" rx="8" ry="3.5" transform="rotate(-38 22 2)" />
        <g className="petal-flower petal-flower--white" transform="translate(28 -17)">
          <ellipse cy="-7" rx="4" ry="7" /><ellipse cy="7" rx="4" ry="7" />
          <ellipse cx="-7" rx="7" ry="4" /><ellipse cx="7" rx="7" ry="4" /><circle r="3" />
        </g>
      </g>
      <g className="envelope-flap-group">
        <path className="envelope-flap" d="M22 50 140 112 258 50 140 24Z" />
        <path className="envelope-flap-line" d="m37 51 103 51L243 51" />
        <g className="envelope-seal">
          <circle r="18" cx="140" cy="83" style={{ fill: `url(#${id}-classic-wax)` }} />
          <path d="m140 71 3.5 8 9 .7-6.7 5.8 2 8.7-7.8-4.6-7.8 4.6 2-8.7-6.7-5.8 9-.7Z" />
        </g>
        <path className="seal-crack seal-crack--left" d="m127 81-8-4 6 11-4 7" />
        <path className="seal-crack seal-crack--right" d="m153 81 8-4-6 11 4 7" />
      </g>
      <path className="envelope-paper-preview" d="M58 54h164v82H58z" />
    </svg>
  );
}
