import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

export function LinenEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  return (
    <svg className="envelope-art envelope-art--linen" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs><linearGradient id={`${id}-linen-paper`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf8" /><stop offset="1" stopColor="#eee7dc" /></linearGradient></defs>
      <path className="envelope-shadow" d="M22 50 140 24l118 26v112H22Z" />
      <path className="envelope-body" d="M22 50 140 76l118-26v112H22Z" style={{ fill: `url(#${id}-linen-paper)` }} />
      <path className="envelope-side envelope-side--left" d="m22 50 118 72-118 40Z" />
      <path className="envelope-side envelope-side--right" d="m258 50-118 72 118 40Z" />
      <path className="envelope-pocket" d="m24 162 116-75 116 75" />
      <path className="linen-weave" d="M36 63h206M36 69h206M40 75h196M38 133h204M44 139h192" />
      <path className="linen-ribbon linen-ribbon--vertical" d="M126 25h28v137h-28z" />
      <path className="linen-ribbon linen-ribbon--horizontal" d="M23 91h234v18H23z" />
      <g className="linen-bow" transform="translate(140 98)">
        <path className="bow-loop bow-loop--left" d="M-3 0Q-42-39-50-9q-5 19 43 18Z" />
        <path className="bow-loop bow-loop--right" d="M3 0Q42-39 50-9q5 19-43 18Z" />
        <path className="bow-tail bow-tail--left" d="m-8 6-16 48 18-12 9-31Z" />
        <path className="bow-tail bow-tail--right" d="m8 6 17 48-19-12-9-31Z" />
        <circle className="bow-knot" r="9" />
      </g>
      <g className="envelope-flap-group">
        <path className="envelope-flap" d="M22 50 140 112 258 50 140 24Z" />
        <path className="envelope-flap-line" d="m37 51 103 51L243 51" />
      </g>
      <path className="envelope-paper-preview" d="M58 54h164v82H58z" />
    </svg>
  );
}
