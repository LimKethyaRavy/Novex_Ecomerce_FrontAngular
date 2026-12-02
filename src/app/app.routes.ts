import { Routes } from '@angular/router';
import { HomePage } from './Page/home/home-page/home-page';
import { ShopPage } from './Page/shop/shop-page/shop-page';
import { ProductDetail } from './Page/product-detail/product-detail';
import { CartPage } from './Page/cart/cart-page/cart-page';
import { AboutUs } from './Page/about-us/about-us';
import { ContactPage } from './Page/contact-page/contact-page';
import { Login } from './Page/auth/login/login';
import { Register } from './Page/auth/register/register';
import { Account } from './Page/account/account';

export const routes: Routes = [
    
    {
        path: '', component: HomePage
    },

    {
        path: 'shop', component: ShopPage
    },
    {
        path: 'product/:id', component: ProductDetail
    },
    {
        path: 'cart', component: CartPage
    },
    {
        path: 'about-us', component: AboutUs
    },
    {
        path: 'contact', component: ContactPage
    },
    {
        path: 'login', component: Login
    },
    {
        path: 'register', component: Register
    },
    {
        path: 'account', component: Account
    }

    
];
