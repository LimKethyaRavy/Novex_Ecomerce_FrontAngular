import { Component } from '@angular/core';


interface navItem {

  name: string,
  path: string,
}

@Component({
  selector: 'app-navbar-components',
  imports: [],
  templateUrl: './navbar-components.html',
  styleUrl: './navbar-components.css',
})
export class NavbarComponents {

  navbar: navItem[] = [
    {
      name: 'Home',
      path: '/'
    },
    {
      name: 'shop',
      path: 'shop'
    },
    {
      name: 'Categoies',
      path: 'category'
    },
    {
      name: 'About Us',
      path: 'about-us'
    },
    {
      name: 'Contact',
      path: 'contact'
    }
  ]

}
