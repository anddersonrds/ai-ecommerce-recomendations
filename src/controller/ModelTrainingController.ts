import type { ModelView } from '../view/ModelTrainingView';
import type { UserService } from '../service/UserService';
import type Events from '../events/events';
import type { User } from '../types/domain';

interface ModelControllerDeps {
  modelView: ModelView;
  userService: UserService;
  events: typeof Events;
}

export class ModelController {
  #modelView: ModelView;
  #userService: UserService;
  #events: typeof Events;
  #currentUser: User | null = null;
  #alreadyTrained = false;

  constructor({ modelView, userService, events }: ModelControllerDeps) {
    this.#modelView = modelView;
    this.#userService = userService;
    this.#events = events;
    this.init();
  }

  static init(deps: ModelControllerDeps): ModelController {
    return new ModelController(deps);
  }

  init(): void {
    this.setupCallbacks();
  }

  setupCallbacks(): void {
    this.#modelView.registerTrainModelCallback(this.handleTrainModel.bind(this));
    this.#modelView.registerRunRecommendationCallback(this.handleRunRecommendation.bind(this));

    this.#events.onUserSelected(user => {
      this.#currentUser = user;
      if (!this.#alreadyTrained) return;
      this.#modelView.enableRecommendButton();
    });

    this.#events.onTrainingComplete(() => {
      this.#alreadyTrained = true;
      if (!this.#currentUser) return;
      this.#modelView.enableRecommendButton();
    });

    this.#events.onUsersUpdated((...data) => {
      this.refreshUsersPurchaseData(...data);
    });

    this.#events.onProgressUpdate(progress => {
      this.handleTrainingProgressUpdate(progress);
    });
  }

  handleTrainModel(): void {
    const users = this.#userService.getUsers();
    this.#events.dispatchTrainModel(users);
  }

  handleTrainingProgressUpdate(progress: { progress: number }): void {
    this.#modelView.updateTrainingProgress(progress);
  }

  handleRunRecommendation(): void {
    const currentUser = this.#currentUser;
    if (!currentUser) return;
    const updatedUser = this.#userService.getUserById(currentUser.id);
    if (!updatedUser) return;
    this.#events.dispatchRecommend(updatedUser);
  }

  refreshUsersPurchaseData({ users }: { users: User[] }): void {
    this.#modelView.renderAllUsersPurchases(users);
  }
}
