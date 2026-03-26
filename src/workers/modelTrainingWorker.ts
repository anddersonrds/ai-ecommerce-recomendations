import '@tensorflow/tfjs';
import { workerEvents } from '../events/constants';
import type { WorkerInboundMessage, WorkerOutboundMessage } from '../types/worker';
import type { User } from '../types/domain';

console.log('Model training worker initialized');

function trainModel({ users }: { users: User[] }): void {
  console.log('Training model with users:', users);

  postMessage({ type: workerEvents.progressUpdate, progress: { progress: 50 } } satisfies WorkerOutboundMessage);
  postMessage({
    type: workerEvents.trainingLog,
    epoch: 1,
    loss: 1,
    accuracy: 1,
  } satisfies WorkerOutboundMessage);

  setTimeout(() => {
    postMessage({ type: workerEvents.progressUpdate, progress: { progress: 100 } } satisfies WorkerOutboundMessage);
    postMessage({ type: workerEvents.trainingComplete } satisfies WorkerOutboundMessage);
  }, 1000);
}

function recommend(user: User): void {
  console.log('will recommend for user:', user);
  // postMessage({
  //   type: workerEvents.recommend,
  //   recommendations: [],
  // });
}

self.onmessage = (e: MessageEvent<WorkerInboundMessage>) => {
  const msg = e.data;
  if (msg.action === workerEvents.trainModel) {
    trainModel({ users: msg.users });
  } else if (msg.action === workerEvents.recommend) {
    recommend(msg.user);
  }
};
