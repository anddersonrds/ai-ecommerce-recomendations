import type { ProductView } from '../view/ProductView';
import type Events from '../events/events';
import type { ProductService } from '../service/ProductService';
import type { User, Product } from '../types/domain';

interface ProductControllerDeps {
  productView: ProductView;
  events: typeof Events;
  productService: ProductService;
}

export class ProductController {
  #productView: ProductView;
  #currentUser: User | null = null;
  #events: typeof Events;
  #productService: ProductService;

  constructor({ productView, events, productService }: ProductControllerDeps) {
    this.#productView = productView;
    this.#productService = productService;
    this.#events = events;
    void this.init();
  }

  static init(deps: ProductControllerDeps): ProductController {
    return new ProductController(deps);
  }

  async init(): Promise<void> {
    this.setupCallbacks();
    this.setupEventListeners();
    const products = await this.#productService.getProducts();
    this.#productView.render(products, true);
  }

  setupEventListeners(): void {
    this.#events.onUserSelected(user => {
      this.#currentUser = user;
      this.#productView.onUserSelected(user);
      this.#events.dispatchRecommend(user);
    });

    this.#events.onRecommendationsReady(({ recommendations }) => {
      this.#productView.render(recommendations, false);
    });
  }

  setupCallbacks(): void {
    this.#productView.registerBuyProductCallback(this.handleBuyProduct.bind(this));
  }

  handleBuyProduct(product: Product): void {
    const user = this.#currentUser;
    if (!user) return;
    this.#events.dispatchPurchaseAdded({ user, product });
  }
}
