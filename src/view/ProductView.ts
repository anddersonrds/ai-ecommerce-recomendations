import { View } from './View';
import type { User, Product } from '../types/domain';

export class ProductView extends View {
  #productList = document.querySelector('#productList')!;
  #buttons: NodeListOf<HTMLButtonElement> | undefined;
  #productTemplate: string | undefined;
  #onBuyProduct: ((product: Product, button: HTMLButtonElement) => void) | undefined;

  constructor() {
    super();
    void this.init();
  }

  async init(): Promise<void> {
    this.#productTemplate = await this.loadTemplate('./src/view/templates/product-card.html');
  }

  onUserSelected(user: User): void {
    this.setButtonsState(user.id ? false : true);
  }

  registerBuyProductCallback(callback: (product: Product, button: HTMLButtonElement) => void): void {
    this.#onBuyProduct = callback;
  }

  render(products: Product[], disableButtons = true): void {
    if (!this.#productTemplate) return;

    const html = products.map(product =>
      this.replaceTemplate(this.#productTemplate!, {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        color: product.color,
        product: JSON.stringify(product),
      })
    ).join('');

    this.#productList.innerHTML = html;
    this.attachBuyButtonListeners();
    this.setButtonsState(disableButtons);
  }

  setButtonsState(disabled: boolean): void {
    if (!this.#buttons) {
      this.#buttons = document.querySelectorAll<HTMLButtonElement>('.buy-now-btn');
    }
    this.#buttons.forEach(button => {
      button.disabled = disabled;
    });
  }

  attachBuyButtonListeners(): void {
    this.#buttons = document.querySelectorAll<HTMLButtonElement>('.buy-now-btn');
    this.#buttons.forEach(button => {
      button.addEventListener('click', () => {
        const product = JSON.parse(button.dataset.product!) as Product;
        const originalText = button.innerHTML;

        button.innerHTML = '<i class="bi bi-check-circle-fill"></i> Added';
        button.classList.remove('btn-primary');
        button.classList.add('btn-success');
        setTimeout(() => {
          button.innerHTML = originalText;
          button.classList.remove('btn-success');
          button.classList.add('btn-primary');
        }, 500);

        this.#onBuyProduct?.(product, button);
      });
    });
  }
}
