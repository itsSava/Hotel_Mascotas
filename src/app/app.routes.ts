import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio';
import { InicialComponent } from './pages/inicial/inicial';

export const routes: Routes = [
  { path: '', component: InicialComponent },
  { path: 'inicio', component: InicioComponent },
  { path: '**', redirectTo: '' },
];
