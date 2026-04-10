import { Injectable } from '@angular/core';

export interface IProduct {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imgUrl?: string;
}

@Injectable({
  providedIn: 'root',
})

export class ShopService {
  // أ- Product list data
  private products: IProduct[] = [
    { id: 1, name: 'Rosy Flower', price: 50000, quantity: 5, imgUrl: 'https://i.pinimg.com/736x/54/09/4f/54094f18284649d4a18dadbe510544ef.jpg' },
    { id: 2, name: 'Daisy Flower', price: 80000, quantity: 2, imgUrl: 'https://i.pinimg.com/736x/20/91/f6/2091f60d9e90172bd69a9314bf686e6d.jpg' },
    { id: 3, name: 'Ister Flower', price: 6000, quantity: 0, imgUrl: 'https://i.pinimg.com/736x/e1/0f/75/e10f7595fc056e657082090e9e1f54de.jpg' },
    { id: 4, name: 'Begonia Flower', price: 6000, quantity: 0, imgUrl: 'https://i.pinimg.com/webp/736x/d2/35/ce/d235ce44f69c216a85c493a605d9a65a.webp' },
    { id: 5, name: 'Tulip Flower', price: 6000, quantity: 0, imgUrl: 'https://i.pinimg.com/736x/e8/c7/74/e8c77480bfc72b39f3441c304ce0b3f2.jpg' },
    { id: 6, name: 'Jasmine Flower', price: 50000, quantity: 5, imgUrl: 'https://i.pinimg.com/736x/d0/b6/53/d0b653a6d2bf2c416541b0b728ea5f6b.jpg' },
    { id: 7, name: 'Gardenia Flower', price: 6000, quantity: 0, imgUrl: 'https://i.pinimg.com/736x/d3/50/02/d35002c0b5db7ef46ebaa7d7e24d4c36.jpg' },
    { id: 8, name: 'Joury Flower', price: 50000, quantity: 5, imgUrl: 'https://i.pinimg.com/736x/cd/8c/06/cd8c06b2dc06f1b067f994ef15102d89.jpg' },
    { id: 8, name: 'Zinnia Flower', price: 50000, quantity: 5, imgUrl: 'https://i.pinimg.com/736x/7c/ae/4c/7cae4cd23e97265b246a0c84d7c7e9d3.jpg' },
  ];

  constructor() { }

  getAllProducts(): IProduct[] {
    return this.products;
  }

  getProductById(id: number): IProduct | undefined {
    return this.products.find(p => p.id === id);
  }

  filterProducts(searchTerm: string): IProduct[] {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  buyProduct(id: number): void {
    const item = this.products.find(p => p.id === id);
    if (item && item.quantity > 0) {
      item.quantity--;
      console.log(`${item.name} - ${item.quantity}`);
    }
  }
}
