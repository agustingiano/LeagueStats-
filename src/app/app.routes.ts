import { Routes } from '@angular/router';
import { History } from './history/history';
import { About } from './about/about';
import { AgregarPartidaComponent } from './agregar-partida/agregar-partida';

export const routes: Routes = [
  { path: 'historial', component: History },
  { path: 'acerca-de', component: About },
  { path: 'cargar-partida', component: AgregarPartidaComponent }, 
  { path: '', redirectTo: '/historial', pathMatch: 'full' }
]; //codigo secreto 555312