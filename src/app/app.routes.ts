import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren : () => import('./components/home.component/home.module').then(m => m.HomeModule)
    }, 
    {
        path: 'about',
        loadChildren : () => import('./components/about.component/about.module').then(m => m.AboutModule)
    }
];
