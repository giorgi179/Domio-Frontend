import { RenderMode } from '@angular/ssr';
export const serverRoutes = [
    { path: 'auth/home', renderMode: RenderMode.Client },
    { path: 'auth/login', renderMode: RenderMode.Client },
    { path: 'auth/register', renderMode: RenderMode.Client },
    { path: 'auth/verify', renderMode: RenderMode.Client },
    { path: 'auth/account', renderMode: RenderMode.Client },
    { path: 'admin', renderMode: RenderMode.Client },
    { path: 'agent', renderMode: RenderMode.Client },
    { path: 'support', renderMode: RenderMode.Client },
    { path: 'products', renderMode: RenderMode.Client },
    { path: 'products/:id', renderMode: RenderMode.Client },
    {
        path: '**',
        renderMode: RenderMode.Prerender
    }
];
