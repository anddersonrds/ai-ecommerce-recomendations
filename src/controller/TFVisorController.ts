import type { TFVisorView } from '../view/TFVisorView';
import type Events from '../events/events';

interface TFVisorControllerDeps {
  tfVisorView: TFVisorView;
  events: typeof Events;
}

export class TFVisorController {
  #tfVisorView: TFVisorView;
  #events: typeof Events;

  constructor({ tfVisorView, events }: TFVisorControllerDeps) {
    this.#tfVisorView = tfVisorView;
    this.#events = events;
    this.init();
  }

  static init(deps: TFVisorControllerDeps): TFVisorController {
    return new TFVisorController(deps);
  }

  init(): void {
    this.setupCallbacks();
  }

  setupCallbacks(): void {
    this.#events.onTrainModel(() => {
      this.#tfVisorView.resetDashboard();
    });

    this.#events.onTFVisLogs(log => {
      this.#tfVisorView.handleTrainingLog(log);
    });
  }
}
