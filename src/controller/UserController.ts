import type { UserView } from '../view/UserView';
import type { UserService } from '../service/UserService';
import type Events from '../events/events';
import type { User, Product } from '../types/domain';

interface UserControllerDeps {
  userView: UserView;
  userService: UserService;
  events: typeof Events;
}

interface PurchaseRemovePayload {
  element: Element | null;
  userId: number | null;
  product: Product;
}

export class UserController {
  #userService: UserService;
  #userView: UserView;
  #events: typeof Events;

  constructor({ userView, userService, events }: UserControllerDeps) {
    this.#userView = userView;
    this.#userService = userService;
    this.#events = events;
  }

  static init(deps: UserControllerDeps): UserController {
    return new UserController(deps);
  }

  async renderUsers(nonTrainedUser: User): Promise<void> {
    const users = await this.#userService.getDefaultUsers();

    this.#userService.addUser(nonTrainedUser);
    const defaultAndNonTrained = [nonTrainedUser, ...users];

    this.#userView.renderUserOptions(defaultAndNonTrained);
    this.setupCallbacks();
    this.setupPurchaseObserver();

    this.#events.dispatchUsersUpdated({ users: defaultAndNonTrained });
  }

  setupCallbacks(): void {
    this.#userView.registerUserSelectCallback(this.handleUserSelect.bind(this));
    this.#userView.registerPurchaseRemoveCallback(this.handlePurchaseRemove.bind(this));
  }

  setupPurchaseObserver(): void {
    this.#events.onPurchaseAdded((...data) => {
      this.handlePurchaseAdded(...data);
    });
  }

  handleUserSelect(userId: number): void {
    const user = this.#userService.getUserById(userId);
    if (!user) return;
    this.#events.dispatchUserSelected(user);
    this.displayUserDetails(user);
  }

  handlePurchaseAdded({ user, product }: { user: User; product: Product }): void {
    const updatedUser = this.#userService.getUserById(user.id);
    if (!updatedUser) return;

    updatedUser.purchases.push({ ...product });
    this.#userService.updateUser(updatedUser);

    const lastPurchase = updatedUser.purchases[updatedUser.purchases.length - 1];
    this.#userView.addPastPurchase(lastPurchase);
    this.#events.dispatchUsersUpdated({ users: this.#userService.getUsers() });
  }

  handlePurchaseRemove({ userId, product }: PurchaseRemovePayload): void {
    if (!userId) return;
    const user = this.#userService.getUserById(userId);
    if (!user) return;

    const index = user.purchases.findIndex(item => item.id === product.id);
    if (index !== -1) {
      user.purchases.splice(index, 1);
      this.#userService.updateUser(user);

      const updatedUsers = this.#userService.getUsers();
      this.#events.dispatchUsersUpdated({ users: updatedUsers });
    }
  }

  displayUserDetails(user: User): void {
    this.#userView.renderUserDetails(user);
    this.#userView.renderPastPurchases(user.purchases);
  }

  getSelectedUserId(): number | null {
    return this.#userView.getSelectedUserId();
  }
}
