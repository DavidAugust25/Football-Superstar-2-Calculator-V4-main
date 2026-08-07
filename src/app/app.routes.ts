import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { LoginPage } from './pages/login-page/login-page';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'login' },
    { path: 'login', component: LoginPage, title: 'Football Superstar 2 - Login' },
    {
        path: 'Version_4.1',
        component: HomePage,
        canActivate: [authGuard],
        title: 'Football Superstar 2 Calculator'
    },
    { path: '**', redirectTo: 'login' }
];
