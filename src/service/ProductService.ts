import type { Product } from '../types/domain';

export class ProductService {
  async getProducts(): Promise<Product[]> {
    const response = await fetch('/products.json');
    return (await response.json()) as Product[];
  }

  async getProductById(id: number): Promise<Product | undefined> {
    const products = await this.getProducts();
    return products.find(product => product.id === id);
  }

  async getProductsByIds(ids: number[]): Promise<Product[]> {
    const products = await this.getProducts();
    return products.filter(product => ids.includes(product.id));
  }
}
