import { Routes } from '@angular/router';

export const routes: Routes = [
 
  {
    path: '@ng/component',
    redirectTo: '', 
    pathMatch: 'full'
  },
  
 
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(aut => aut.AuthModule)
  },
  {
    path: '',
    redirectTo: '/auth',
    pathMatch: 'full'
  }
];