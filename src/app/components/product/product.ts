import { Component } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { Shadow } from '../../Directives/shadow';
import { RouterLink } from '@angular/router';
import { ProductDetails } from '../product-details/product-details';
import { CreditPipe } from '../../pipes/credit-pipe';

@Component({
  selector: 'app-product',
  imports: [CommonModule,FormsModule,Shadow,RouterLink, ProductDetails,CreditPipe],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: Iproduct[];
  categories: Icategory[];
  selectedCatId:number = 0;
  filteredProducts: Iproduct[] = [];
  currentSelectedProduct: Iproduct | null = null;
  currentDate: Date = new Date();

  constructor() {
    this.products = [
      {id: 100,name: 'Tulip Bouquet ',price: 3000,quantity: 10,catId: 1,imgUrl: 'https://i.pinimg.com/1200x/20/28/ec/2028ec8911b2fbc94a53cfa003de4ce1.jpg',},

      {id: 200,name: 'Lily of the Valley Bouquet',price: 1800,quantity: 20,catId: 1,imgUrl: 'https://i.pinimg.com/webp/1200x/4f/91/f8/4f91f8628889a19bd4b6664fe47bccfb.webp',},

      {id: 700,name: 'Gardenia Bouquet',price: 1000,quantity: 0,catId: 1,imgUrl: 'https://i.pinimg.com/webp/1200x/4a/d3/43/4ad343533e8e725e158d57aedff0802c.webp',},

      {id: 300,name: 'Jasmine Bouquet',price: 800,quantity: 3,catId: 2,imgUrl: 'https://i.pinimg.com/webp/1200x/52/a6/1f/52a61f287f7132cddb3c5c1c9e70a513.webp',},

      {id: 400,name: 'Daisy Bouquet',price: 1500,quantity: 3,catId: 2,imgUrl: 'https://i.pinimg.com/webp/1200x/59/04/6f/59046fcec9081fcb1b69f4ef2671bec0.webp',},

      {id: 500,name: 'Ister Bouquet',price: 2000,quantity: 3,catId: 1,imgUrl: 'https://i.pinimg.com/1200x/0b/ce/57/0bce5740816b59418e40487b239515d9.jpg',},

      {id: 600,name: 'Orchid Bouquet',price: 3000,quantity: 3,catId: 2,imgUrl: 'https://i.pinimg.com/webp/1200x/d2/92/18/d292188520d3a89ee835807df37d1a73.webp',},

      {id: 800,name: 'Zinnia Bouquet',price: 1200,quantity: 2,catId: 1,imgUrl: 'https://i.pinimg.com/1200x/11/ef/e3/11efe333a8402016a555551ded6ec5cf.jpg',},

    ];

    this.categories =[
      {id:1,name:'widding Bouquet'},
      {id:2,name:'Graduation Bouquet'},
    ];

    this.filteredProducts = this.products;
  }

  filterProducts() {
  const id = Number(this.selectedCatId);
  if (id === 0) {
    this.filteredProducts = this.products;
  } else {
    this.filteredProducts = this.products.filter(p => p.catId === id);
  }
}
  buyproduct(prod: Iproduct) {
    if (prod.quantity > 0){
      prod.quantity--;
      console.log(`${prod.quantity}`);
    }
  }

  //Child&Parent..day3-task4
  openDetails(prod: Iproduct){
    this.currentSelectedProduct= prod;
  }

  hideDetails(){
    this.currentSelectedProduct = null;
  }

}

