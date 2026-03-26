export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  color: string;
}

export interface User {
  id: number;
  name: string;
  age: number;
  purchases: Product[];
}
