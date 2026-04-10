import { Component, Input, OnChanges, SimpleChanges, OnInit, inject } from '@angular/core';
import { ShopService, IProduct } from '../../service/shop.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Shadow } from "../../Directives/shadow";

@Component({
  selector: 'app-card-shop',
  standalone: true,
  imports: [CommonModule, RouterLink, Shadow],
  templateUrl: './cardshop.html',
  styleUrl: './cardshop.css'
})
export class CardShop implements OnInit, OnChanges {
  @Input() filterText: string = '';

  private _shopService = inject(ShopService);

  allProducts: IProduct[] = [];
  filteredProducts: IProduct[] = [];

  ngOnInit(): void {
    this.allProducts = this._shopService.getAllProducts();
    this.filteredProducts = this.allProducts;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filterText']) {
      this.performFilter();
    }
  }

  performFilter() {
    const searchVal = this.filterText.toLowerCase();
    this.filteredProducts = this.allProducts.filter(product =>
      product.name.toLowerCase().includes(searchVal)
    );
  }

  onBuy(id: number) {
    this._shopService.buyProduct(id);
  }
}
