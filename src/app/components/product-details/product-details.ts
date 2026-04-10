import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Iproduct } from '../../models/iproduct';

@Component({
  selector: 'app-product-details',
  imports: [],
  standalone: true,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  @Input() selectedProduct: Iproduct |null = null;

  @Output() closeDetails = new EventEmitter<void>();

  onClose(){
    this.closeDetails.emit();
  }
}
