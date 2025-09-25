import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ListagemComponent } from './pages/listagem/listagem.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { GerenciarCartoesComponent } from './pages/gerenciar-cartoes/gerenciar-cartoes.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'listagem', component: ListagemComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'gerenciar-cartoes', component: GerenciarCartoesComponent },
];
