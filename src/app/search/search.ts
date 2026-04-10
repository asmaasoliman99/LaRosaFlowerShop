import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductApiService } from '../service/productapi';
import { Product } from '../models/productapi';

@Component({
  selector: 'app-search-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.html',
  styleUrls: ['./search.css']
})
export class SearchProductsComponent {
  searchTerm = '';
  products: Product[] = [];
  loading = false;
  searched = false;
  error = '';

  constructor(private productService: ProductApiService) {}

  search(): void {
    if (!this.searchTerm.trim()) return;

    this.loading = true;
    this.searched = false;
    this.error = '';
    this.products = [];

    this.productService.searchProducts(this.searchTerm.trim()).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.searched = true;
      },
      error: (err) => {
        this.error = 'Something went wrong. Please try again.';
        this.loading = false;
        this.searched = true;
        console.error(err);
      }
    });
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
