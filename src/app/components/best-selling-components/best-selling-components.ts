import { Component, inject } from '@angular/core';
import { Product } from '../../data/product';
import { NgClass } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
import { TokhrPipe } from '../../pipes/tokhr-pipe';
import { RouterLink } from '@angular/router';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-best-selling-components',
  imports: [NgClass, CurrencyPipe, TokhrPipe, RouterLink],
  templateUrl: './best-selling-components.html',
  styleUrl: './best-selling-components.css',
})
export class BestSellingComponents {
  private readonly cartService = inject(Cart);

  product = Product;

  bestSelling = this.product.filter(product => product.tage.includes('BestSelling')).slice(0,4);

  addToCart(product: (typeof Product)[number]): void {
    this.cartService.addToCart(product);
  }
}
