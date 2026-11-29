import { Routes } from '@angular/router';
import { HomePage } from './Page/home/home-page/home-page';
import { ShopPage } from './Page/shop/shop-page/shop-page';

export const routes: Routes = [
    
    {
        path: '', component: HomePage
    },
    {
        path: 'shop', component: ShopPage
    }

    
];
