import { Routes } from '@angular/router';
import { ProductList } from './pages/products/product-list/product-list';
import { ProductForm } from './pages/products/product-form/product-form';



export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'products', component: ProductList },
    { path: 'products/new', component: ProductForm },
    { path: 'products/:id/edit', component: ProductForm },
    { path: '**', redirectTo: 'products' },

];
