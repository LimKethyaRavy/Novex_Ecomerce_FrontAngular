import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ProductModel } from '../../model/ProductModel';
import { Product } from '../../data/product';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {

  product: ProductModel | undefined;

  products = Product;

  quantity: number = 1;

  private readonly destroyRef = inject(DestroyRef);
  private readonly cartService = inject(Cart);

  constructor(
    private route: ActivatedRoute,
  ){}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const id = Number(params.get('id'));
        this.product = Number.isInteger(id)
          ? this.products.find(item => item.pro_id === id)
          : undefined;
        this.quantity = 1;
      });
  }

getRelatedProduct(): ProductModel[] {
  if (!this.product) return [];

  return this.products
    .filter(item => item.pro_id !== this.product?.pro_id)
    .slice(0, 4);
}

increaseQty() {
  this.quantity++;
}

decreaseQty(){

  if(this.quantity <= 0) {

    this.quantity = 0;
    return;

    
  }
  this.quantity--;

  
}

addToCart() {
  if (!this.product) return;
  this.cartService.addToCart(this.product, this.quantity);
}

}
