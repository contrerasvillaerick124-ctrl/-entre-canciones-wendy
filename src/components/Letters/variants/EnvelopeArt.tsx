import type { EnvelopeArtProps, EnvelopeVariant } from './types';
import { ClassicEnvelopeArt } from './ClassicEnvelopeArt';
import { LinenEnvelopeArt } from './LinenEnvelopeArt';
import { PocketEnvelopeArt } from './PocketEnvelopeArt';
import { LavenderEnvelopeArt } from './LavenderEnvelopeArt';
import { WatercolorEnvelopeArt } from './WatercolorEnvelopeArt';

interface Props extends EnvelopeArtProps {
  variant: EnvelopeVariant;
}

export function EnvelopeArt({ variant, abierta, titulo }: Props) {
  switch (variant) {
    case 'linen': return <LinenEnvelopeArt abierta={abierta} />;
    case 'pocket': return <PocketEnvelopeArt abierta={abierta} />;
    case 'lavender': return <LavenderEnvelopeArt abierta={abierta} titulo={titulo} />;
    case 'watercolor': return <WatercolorEnvelopeArt abierta={abierta} />;
    default: return <ClassicEnvelopeArt abierta={abierta} />;
  }
}

export type { EnvelopeVariant } from './types';
