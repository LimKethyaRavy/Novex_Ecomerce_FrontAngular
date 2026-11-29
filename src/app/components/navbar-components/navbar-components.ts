import { Component, inject } from '@angular/core';
import { Categories } from '../../data/category';
import { Inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
FormsModule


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
export class NavbarComponents {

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
      name: 'Categories',
      path: '/category',
      isDropDown: true,
      exact: true
      
    },
    {
      name: 'About Us',
      path: '/about-us',
   
    },
    {
      name: 'Contact',
      path: '/contact',
     
    }
  ]
  
 
}
