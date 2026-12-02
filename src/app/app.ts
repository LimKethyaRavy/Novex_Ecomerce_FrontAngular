import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StorefrontLayouts } from './layouts/storefront-layouts/storefront-layouts';
import Aos from 'aos';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StorefrontLayouts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Novex_Electronic_Ecomerce');

    ngAfterViewInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }
}
