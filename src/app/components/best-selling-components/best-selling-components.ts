import { Component } from '@angular/core';
import { Product } from '../../data/product';
import { NgClass } from '@angular/common';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-best-selling-components',
  imports: [NgClass, CurrencyPipe],
  templateUrl: './best-selling-components.html',
  styleUrl: './best-selling-components.css',
})
export class BestSellingComponents {

  product = Product;

  bestSelling = this.product.filter(product => product.tage.includes('BestSelling')).slice(0,4);

}
