import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-banner-components',
  imports: [RouterLink],
  templateUrl: './banner-components.html',
  styleUrl: './banner-components.css',
})
export class BannerComponents {

  banners = [
  {
    id: 1,
    label: 'NEW ARRIVAL',
    title: 'Tech That Powers',
    highlight: 'Your Life.',
    description: 'Discover next-generation performance and premium technology.',
    image: '../assets/image/banner-1.png',
    buttonText: 'Shop Now',
    link: '/shop'
  },
  {
    id: 2,
    label: 'SPECIAL OFFER',
    title: 'Find your keySound',
    highlight: 'Mechanical Keyboard',
    description: 'Experience powerful performance with our latest gaming collection.',
    image: 'https://mechanicalkeyboards.com/cdn/shop/files/Keyboard_Banner_June25.png?v=1754131441&width=1920',
    buttonText: 'Explore Deals',
    link: '/shop'
  },
  {
    id: 3,
    label: 'SMART LIVING',
    title: 'Technology Meets',
    highlight: 'Your Lifestyle.',
    description: 'Discover smarter devices designed for everyday living.',
    image: 'https://press.asus.com/assets/w_1266,h_844/7f0dcfa6-a660-4cf0-8ee7-5923485484cb/ROGSTR~1.JPG',
    buttonText: 'Discover More',
    link: '/shop'
  }
];
}
