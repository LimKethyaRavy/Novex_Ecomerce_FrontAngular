import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Categories } from '../../data/category';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Cart } from '../../services/cart';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';


interface navItem {

  name: string,
  path: string,
  isDropDown?: boolean,
  exact?:boolean;
}

@Component({
  selector: 'app-navbar-components',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-components.html',
  styleUrl: './navbar-components.css',
})
export class NavbarComponents implements OnInit {
  private readonly cartService = inject(Cart);
  private readonly destroyRef = inject(DestroyRef);

  cartCount = 0;

  category = Categories;

  isDropDown: boolean = false;

  navbar: navItem[] = [
    {
      name: 'Home',
      path: '/',
      exact: true
  
    },
    {
      name: 'shop',
      path: '/shop',
  
    },
    
    {
      name: 'AboutUs',
      path: '/about-us',
   
    },
    {
      name: 'Contact',
      path: '/contact',
     
    }
  ]

  ngOnInit(): void {
    this.cartService.cartItems$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(items => {
        this.cartCount = items.reduce((total, item) => total + item.quantity, 0);
      });
  }

  constructor(

    private authService: AuthService,
    private router: Router
  ) {}

  accountClick(): void {
    if(this.authService.isLoggedIn()) {
      this.router.navigate(['/account']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}
