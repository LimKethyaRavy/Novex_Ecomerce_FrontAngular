import { Component, inject } from '@angular/core';
import { Product } from '../../data/product';
import { NgClass } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
import { TokhrPipe } from '../../pipes/tokhr-pipe';
import { RouterLink } from '@angular/router';
import { Cart } from '../../services/cart';
@Component({
  selector: 'app-new-product-components',
  imports: [NgClass, CurrencyPipe, TokhrPipe, RouterLink],
  templateUrl: './new-product-components.html',
  styleUrl: './new-product-components.css',
})
export class NewProductComponents {
   private readonly cartService = inject(Cart);

   product = Product;
  
   newProduct = this.product.filter(newProduct => newProduct.tage.includes('NEW')).slice(0,4);

   addToCart(product: (typeof Product)[number]): void {
     this.cartService.addToCart(product);
   }
}
