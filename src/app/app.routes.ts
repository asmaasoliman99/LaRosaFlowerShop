import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Product } from './components/product/product';
import { ProductDetails } from './components/product-details/product-details';
import { ShopDetails } from './components/shop-details/shop-details';
import { Shoplist } from './components/shoplist/shoplist';
import { NotFound } from './components/not-found/not-found';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Login } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { APIProductsComponent } from './components/api-product/api-product';
import { guestGuard } from './Guard/gest.guard';
import { authGuard } from './Guard/auth.guard';
import {SearchProductsComponent } from './search/search';



export const routes: Routes = [
  {path: 'Home', component:Home},
  {path: 'Header', component:Header},
  {path: 'Footer', component:Footer},
  {path:'product', component:Product},
  {path: 'ProductDetails',component:ProductDetails},
  {path: 'products', component: Shoplist },
  {path: 'products/:id',component:ShopDetails},
  {path:'About',component:About},
  {path:'Contact',component:Contact},
  {path: 'Login', component:Login, canActivate: [guestGuard] },
  {path: 'Register', component:RegisterComponent, canActivate:[guestGuard] },
  {path:'APIProductsComponent',component:APIProductsComponent, canActivate:[authGuard] },

  {path: 'search-products',
    loadComponent: () => import('./search/search').then(m => m.SearchProductsComponent),
    canActivate: [authGuard]},

  {path: '', redirectTo: 'Home', pathMatch: 'full' },
  {path: '**', redirectTo: 'not' },
  {path: "**", component:NotFound}
];
