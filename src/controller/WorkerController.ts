import { workerEvents } from '../events/constants';
import type Events from '../events/events';
import type { User } from '../types/domain';
import type { WorkerOutboundMessage } from '../types/worker';

interface WorkerControllerDeps {
  worker: Worker;
  events: typeof Events;
}

export class WorkerController {
  #worker: Worker;
  #events: typeof Events;
  #alreadyTrained = false;

  constructor({ worker, events }: WorkerControllerDeps) {
    this.#worker = worker;
    this.#events = events;
    this.#alreadyTrained = false;
    this.init();
  }

  init(): void {
    this.setupCallbacks();
  }

  static init(deps: WorkerControllerDeps): WorkerController {
    return new WorkerController(deps);
  }

  setupCallbacks(): void {
    this.#events.onTrainModel(data => {
      this.#alreadyTrained = false;
      this.triggerTrain(data);
    });

    this.#events.onTrainingComplete(() => {
      this.#alreadyTrained = true;
    });

    this.#events.onRecommend(data => {
      if (!this.#alreadyTrained) return;
      this.triggerRecommend(data);
    });

    const eventsToIgnoreLogs: string[] = [
      workerEvents.progressUpdate,
      workerEvents.trainingLog,
      workerEvents.tfVisData,
      workerEvents.tfVisLogs,
      workerEvents.trainingComplete,
    ];

    this.#worker.onmessage = (event: MessageEvent<WorkerOutboundMessage>) => {
      const data = event.data;

      if (!eventsToIgnoreLogs.includes(data.type)) console.log(data);

      if (data.type === workerEvents.progressUpdate) {
        this.#events.dispatchProgressUpdate(data.progress);
      }
      if (data.type === workerEvents.trainingComplete) {
        this.#events.dispatchTrainingComplete();
      }
      if (data.type === workerEvents.tfVisData) {
        this.#events.dispatchTFVisorData(data.data);
      }
      if (data.type === workerEvents.trainingLog) {
        this.#events.dispatchTFVisLogs(data);
      }
      if (data.type === workerEvents.recommend) {
        this.#events.dispatchRecommendationsReady({ recommendations: data.recommendations });
      }
    };
  }

  triggerTrain(users: User[]): void {
    this.#worker.postMessage({ action: workerEvents.trainModel, users });
  }

  triggerRecommend(user: User): void {
    this.#worker.postMessage({ action: workerEvents.recommend, user });
  }
}
