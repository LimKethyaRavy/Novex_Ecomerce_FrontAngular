import { Component } from '@angular/core';
import { Product } from '../../data/product';
import { NgClass } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-new-product-components',
  imports: [NgClass, CurrencyPipe],
  templateUrl: './new-product-components.html',
  styleUrl: './new-product-components.css',
})
export class NewProductComponents {

   product = Product;
  
   newProduct = this.product.filter(newProduct => newProduct.tage.includes('NEW')).slice(0,4);
  

}
