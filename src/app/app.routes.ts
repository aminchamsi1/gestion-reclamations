import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { DashboardClientComponent } from './components/dashboard-client/dashboard-client.component';
import { WelcomeComponent } from './components/welcome/welcome.component';

export const appRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardClientComponent },
  {path:'welcome', component:WelcomeComponent},
  { path: '', redirectTo: '/welcome', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' } // wildcard for unknown paths
];
