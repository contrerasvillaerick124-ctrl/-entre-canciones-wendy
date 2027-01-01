import type { EnvelopeArtProps, EnvelopeVariant } from './types';
import { RosaEnvelopeArt } from './RosaEnvelopeArt';
import { RosaCarmesiEnvelopeArt } from './RosaCarmesiEnvelopeArt';
import { GirasolEnvelopeArt } from './GirasolEnvelopeArt';
import { TulipanEnvelopeArt } from './TulipanEnvelopeArt';
import { IrisEnvelopeArt } from './IrisEnvelopeArt';
import { LirioEnvelopeArt } from './LirioEnvelopeArt';

interface Props extends EnvelopeArtProps {
  variant: EnvelopeVariant;
}

export function EnvelopeArt({ variant, abierta, titulo }: Props) {
  switch (variant) {
    case 'lirio': return <LirioEnvelopeArt abierta={abierta} titulo={titulo} />;
    case 'carmesi': return <RosaCarmesiEnvelopeArt abierta={abierta} titulo={titulo} />;
    case 'girasol': return <GirasolEnvelopeArt abierta={abierta} titulo={titulo} />;
    case 'tulipan': return <TulipanEnvelopeArt abierta={abierta} titulo={titulo} />;
    case 'iris': return <IrisEnvelopeArt abierta={abierta} titulo={titulo} />;
    default: return <RosaEnvelopeArt abierta={abierta} titulo={titulo} />;
  }
}

export type { EnvelopeVariant } from './types';
