import { View } from './View';
import type { User, Product } from '../types/domain';

interface PurchaseRemovePayload {
  element: Element | null;
  userId: number | null;
  product: Product;
}

export class UserView extends View {
  #userSelect = document.querySelector<HTMLSelectElement>('#userSelect')!;
  #userAge = document.querySelector<HTMLInputElement>('#userAge')!;
  #pastPurchasesList = document.querySelector('#pastPurchasesList')!;

  #purchaseTemplate: string | undefined;
  #onUserSelect: ((userId: number) => void) | undefined;
  #onPurchaseRemove: ((data: PurchaseRemovePayload) => void) | undefined;
  #pastPurchaseElements: Element[] = [];

  constructor() {
    super();
    void this.init();
  }

  async init(): Promise<void> {
    this.#purchaseTemplate = await this.loadTemplate('./src/view/templates/past-purchase.html');
    this.attachUserSelectListener();
  }

  registerUserSelectCallback(callback: (userId: number) => void): void {
    this.#onUserSelect = callback;
  }

  registerPurchaseRemoveCallback(callback: (data: PurchaseRemovePayload) => void): void {
    this.#onPurchaseRemove = callback;
  }

  renderUserOptions(users: User[]): void {
    const options = users.map(user => `<option value="${user.id}">${user.name}</option>`).join('');
    this.#userSelect.innerHTML += options;
  }

  renderUserDetails(user: User): void {
    this.#userAge.value = String(user.age);
  }

  renderPastPurchases(pastPurchases: Product[]): void {
    if (!this.#purchaseTemplate) return;

    if (!pastPurchases || pastPurchases.length === 0) {
      this.#pastPurchasesList.innerHTML = '<p>No past purchases found.</p>';
      return;
    }

    const html = pastPurchases.map(product =>
      this.replaceTemplate(this.#purchaseTemplate!, {
        ...product,
        product: JSON.stringify(product),
      })
    ).join('');

    this.#pastPurchasesList.innerHTML = html;
    this.attachPurchaseClickHandlers();
  }

  addPastPurchase(product: Product): void {
    if (this.#pastPurchasesList.innerHTML.includes('No past purchases found')) {
      this.#pastPurchasesList.innerHTML = '';
    }

    const purchaseHtml = this.replaceTemplate(this.#purchaseTemplate!, {
      ...product,
      product: JSON.stringify(product),
    });

    this.#pastPurchasesList.insertAdjacentHTML('afterbegin', purchaseHtml);

    const newPurchase = this.#pastPurchasesList.firstElementChild?.querySelector('.past-purchase');
    if (newPurchase) {
      newPurchase.classList.add('past-purchase-highlight');
      setTimeout(() => {
        newPurchase.classList.remove('past-purchase-highlight');
      }, 1000);
    }

    this.attachPurchaseClickHandlers();
  }

  attachUserSelectListener(): void {
    this.#userSelect.addEventListener('change', event => {
      const target = event.target as HTMLSelectElement;
      const userId = target.value ? Number(target.value) : null;

      if (userId) {
        this.#onUserSelect?.(userId);
      } else {
        this.#userAge.value = '';
        this.#pastPurchasesList.innerHTML = '';
      }
    });
  }

  attachPurchaseClickHandlers(): void {
    this.#pastPurchaseElements = [];

    const purchaseElements = document.querySelectorAll('.past-purchase');
    purchaseElements.forEach(purchaseElement => {
      this.#pastPurchaseElements.push(purchaseElement);

      (purchaseElement as HTMLElement).onclick = () => {
        const product = JSON.parse((purchaseElement as HTMLElement).dataset.product!) as Product;
        const userId = this.getSelectedUserId();
        const element = purchaseElement.closest('.col-md-6');

        this.#onPurchaseRemove?.({ element, userId, product });

        if (element) {
          (element as HTMLElement).style.transition = 'opacity 0.5s ease';
          (element as HTMLElement).style.opacity = '0';

          setTimeout(() => {
            element.remove();
            if (document.querySelectorAll('.past-purchase').length === 0) {
              this.renderPastPurchases([]);
            }
          }, 500);
        }
      };
    });
  }

  getSelectedUserId(): number | null {
    return this.#userSelect.value ? Number(this.#userSelect.value) : null;
  }
}
