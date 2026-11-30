import { Component } from '@angular/core';
import { BannerComponents } from '../../../components/banner-components/banner-components';
import { Categories } from '../../../data/category';
import { RouterLink } from '@angular/router';
import { BestSellingComponents } from '../../../components/best-selling-components/best-selling-components';
import { NewProductComponents } from '../../../components/new-product-components/new-product-components';

@Component({
  selector: 'app-home-page',
  imports: [BannerComponents, RouterLink, BestSellingComponents, NewProductComponents],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {

  category = Categories;
}
