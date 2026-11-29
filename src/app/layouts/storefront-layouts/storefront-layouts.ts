import { Component } from '@angular/core';
import { NavbarComponents } from '../../components/navbar-components/navbar-components';
import { FooterComponents } from '../../components/footer-components/footer-components';
import { RouterOutlet } from '../../../../node_modules/@angular/router/types/_router_module-chunk';

@Component({
  selector: 'app-storefront-layouts',
  imports: [NavbarComponents, FooterComponents, RouterOutlet],
  templateUrl: './storefront-layouts.html',
  styleUrl: './storefront-layouts.css',
})
export class StorefrontLayouts {}
