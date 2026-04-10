import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../service/shop.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-details.html'
})
export class ShopDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ShopService);

  product: any;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
  this.product = this.productService.getProductById(id);
  }
}
