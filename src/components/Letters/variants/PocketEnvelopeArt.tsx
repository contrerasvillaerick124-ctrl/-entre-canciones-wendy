import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

export function PocketEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  return (
    <svg className="envelope-art envelope-art--pocket" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs><linearGradient id={`${id}-pocket-paper`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eee5f2" /><stop offset="1" stopColor="#dcd0e7" /></linearGradient></defs>
      <path className="envelope-shadow" d="M22 39h236v123H22z" />
      <path className="envelope-body" d="M22 34h236v128H22z" style={{ fill: `url(#${id}-pocket-paper)` }} />
      <path className="pocket-border" d="M28 40h224v116H28z" />
      <path className="pocket-front" d="m28 91 112 54 112-54v65H28Z" />
      <path className="pocket-top-stitch" d="M39 91h202" />
      <path className="pocket-paper" d="M57 82h166v78H57z" />
      <path className="pocket-paper-lines" d="M78 104h124m-124 13h110m-110 13h96" />
      <path className="pocket-thread" d="M140 95q-19-13-8-23t19 5q8 13-11 18" />
      <circle className="pocket-thread-button" cx="140" cy="95" r="7" />
      <circle className="pocket-seal" cx="140" cy="95" r="8" />
      <circle className="pocket-seal-center" cx="140" cy="95" r="3" />
      <path className="pocket-corner pocket-corner--left" d="M22 47v-8h8M250 39h8v8M22 154v8h8m220-8v8h8" />
    </svg>
  );
}
