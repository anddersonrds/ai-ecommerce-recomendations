import type { User, Product } from './domain';

export type WorkerInboundMessage =
  | { action: 'train:model'; users: User[] }
  | { action: 'recommend'; user: User };

export type WorkerOutboundMessage =
  | { type: 'progress:update'; progress: { progress: number } }
  | { type: 'training:log'; epoch: number; loss: number; accuracy: number }
  | { type: 'training:complete' }
  | { type: 'tfvis:data'; data: unknown }
  | { type: 'recommend'; recommendations: Product[] };
