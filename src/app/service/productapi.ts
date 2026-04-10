import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URLS } from '../constants/API_URLS';
import { Product } from '../models/productapi';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(API_URLS.products);
  }

    getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(API_URLS.productById(id));
  }

  searchProducts(title: string): Observable<Product[]> {
    return this.http.get<Product[]>(API_URLS.productSearch(title));
  }
    getImage(product: Product): string {
    try {
      const raw = product.images?.[0];
      if (raw?.startsWith('["')) {
        return JSON.parse(raw)[0];
      }
      return raw || 'https://placehold.co/300x200?text=No+Image';
    } catch {
      return 'https://placehold.co/300x200?text=No+Image';
    }
  }

}
