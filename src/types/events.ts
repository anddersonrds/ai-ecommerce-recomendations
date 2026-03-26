import type { User, Product } from './domain';

declare global {
  interface DocumentEventMap {
    'user:selected': CustomEvent<User>;
    'users:updated': CustomEvent<{ users: User[] }>;
    'purchase:added': CustomEvent<{ user: User; product: Product }>;
    'purchase:remove': CustomEvent<{ userId: number; product: Product }>;
    'training:train': CustomEvent<User[]>;
    'training:complete': CustomEvent<void>;
    'model:progress-update': CustomEvent<{ progress: number }>;
    'recommendations:ready': CustomEvent<{ recommendations: Product[] }>;
    'recommend': CustomEvent<User>;
    'tfvis:logs': CustomEvent<{ type: string; epoch: number; loss: number; accuracy: number }>;
    'tfvis:data': CustomEvent<unknown>;
  }
}

export {};
