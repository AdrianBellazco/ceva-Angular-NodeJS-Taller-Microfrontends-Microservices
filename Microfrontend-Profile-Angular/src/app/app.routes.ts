import { Routes } from '@angular/router';

export const routes: Routes = [

 { 
    path: '', 
    loadComponent: () => import('./pages/profile').then((m) => m.Profile)
  },

];
