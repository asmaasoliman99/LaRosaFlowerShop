import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductApiService } from '../../service/productapi';
import { Product } from '../../models/productapi';

@Component({
  selector: 'app-products-api',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-product.html',
  styleUrls: ['./api-product.css']
})
export class APIProductsComponent implements OnInit {
  private productService = inject(ProductApiService);

  products: Product[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Something went wrong. Please try again.';
        this.loading = false;
        console.error('API Error:', err);
      }
    });
  }

  getImage(product: Product): string {
    const raw = product.images?.[0];
    if (raw && raw.startsWith('["')) {
      try {
        return JSON.parse(raw)[0];
      } catch { return raw; }
    }
    return raw || 'https://placehold.co/400';
  }
}
