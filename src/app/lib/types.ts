
export type ProductionStage = 
  | 'Almacén' 
  | 'Corte' 
  | 'Desbaste' 
  | 'Armado' 
  | 'Guarnición' 
  | 'Soladura' 
  | 'Emplantillado' 
  | 'Finalizado';

export const PRODUCTION_STAGES: ProductionStage[] = [
  'Almacén',
  'Corte',
  'Desbaste',
  'Armado',
  'Guarnición',
  'Soladura',
  'Emplantillado',
  'Finalizado'
];

export const STAGE_COLORS: Record<ProductionStage, string> = {
  'Almacén': 'border-l-indigo-500',
  'Corte': 'border-l-orange-500',
  'Desbaste': 'border-l-amber-500',
  'Armado': 'border-l-blue-500',
  'Guarnición': 'border-l-purple-500',
  'Soladura': 'border-l-cyan-500',
  'Emplantillado': 'border-l-pink-500',
  'Finalizado': 'border-l-emerald-500'
};

export const STAGE_CHIP_COLORS: Record<ProductionStage, string> = {
  'Almacén': 'bg-indigo-500/10 text-indigo-400',
  'Corte': 'bg-orange-500/10 text-orange-400',
  'Desbaste': 'bg-amber-500/10 text-amber-400',
  'Armado': 'bg-blue-500/10 text-blue-400',
  'Guarnición': 'bg-purple-500/10 text-purple-400',
  'Soladura': 'bg-cyan-500/10 text-cyan-400',
  'Emplantillado': 'bg-pink-500/10 text-pink-400',
  'Finalizado': 'bg-emerald-500/10 text-emerald-400'
};

export interface ProductionOrder {
  id: string;
  orderId: string;
  clientName: string;
  clientNit?: string;
  clientPhone?: string;
  clientEmail?: string;
  clientAddress?: string;
  city: string;
  material?: string;
  color?: string;
  creationDate: string;
  stage: ProductionStage;
  sizes: Record<string, number>;
  totalPairs: number;
  observations?: string;
  createdBy?: string;
}
