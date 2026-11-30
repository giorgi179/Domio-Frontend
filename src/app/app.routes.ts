import { Routes } from '@angular/router';
import { AuthShellComponent } from './components/auth/AuthShellComponent';
import { sessionGuard } from './guards/session.guard';
import { roleGuard } from './guards/role.guard';
import { authOnlyGuard } from './guards/auth-only.guard';


export const routes: Routes = [
    {
        path: 'products',
        loadComponent: () => import('./components/products/products-page').then(m => m.ProductsPageComponent),
        title: 'Browse properties | Domio'
    },
    {
        path: 'products/:id',
        loadComponent: () => import('./components/products/product-detail').then(m => m.ProductDetailComponent),
        title: 'Property details | Domio'
    },
    {
        path: 'admin',
        canMatch: [roleGuard(['admin'])],
        canActivate: [roleGuard(['admin'])],
        loadComponent: () => import('./components/panels/admin-panel').then(m => m.AdminPanelComponent),
        title: 'Domio Admin'
    },
    {
        path: 'agent',
        canMatch: [roleGuard(['agent', 'admin'])],
        canActivate: [roleGuard(['agent', 'admin'])],
        loadComponent: () => import('./components/panels/agent-panel').then(m => m.AgentPanelComponent),
        title: 'Domio Agent'
    },
    {
        path: 'support',
        canMatch: [roleGuard(['support', 'admin'])],
        canActivate: [roleGuard(['support', 'admin'])],
        loadComponent: () => import('./components/panels/support-panel').then(m => m.SupportPanelComponent),
        title: 'Domio Support'
    },
    {
        path: 'auth',
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'register'
            },
            {
                path: 'login',
                canActivate: [authOnlyGuard],
                component: AuthShellComponent
            },
            {
                path: '',
                component: AuthShellComponent,
                children: [
                    {
                        path: 'register',
                        canActivate: [authOnlyGuard],
                        loadComponent: () =>
                            import('./components/register/register').then(m => m.RegisterComponent)
                    },
                    {
                        path: 'verify',
                        canActivate: [authOnlyGuard],
                        loadComponent: () =>
                            import('./components/verify/verify').then(m => m.VerifyComponent)
                    }
                ]
            },
            {
                path: 'account',
                canActivate: [sessionGuard],
                loadComponent: () =>
                    import('./components/account/account').then(m => m.AccountComponent)
            },
            {
                path: 'home',
                loadComponent: () =>
                    import('./components/home/home').then(m => m.Home)
            },
        ]
    },
    {
        path: 'about',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: { siteInfoPage: 'about' },
        title: 'About Domio | Domio'
    },
    {
        path: 'help',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: { siteInfoPage: 'help' },
        title: 'Help & FAQ | Domio'
    },
    {
        path: 'contact',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: { siteInfoPage: 'contact' },
        title: 'Contact | Domio'
    },
    {
        path: 'terms',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: { siteInfoPage: 'terms' },
        title: 'Terms of Use | Domio'
    },
    {
        path: 'privacy',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: { siteInfoPage: 'privacy' },
        title: 'Privacy Policy | Domio'
    },
    { path: '', pathMatch: 'full', redirectTo: 'auth/home' },
    { path: '**', redirectTo: 'auth/home' }
];