export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface CartItemType extends Product {
  quantity: number;
}

export interface ChefTip {
  title: string;
  suggestion: string;
}
