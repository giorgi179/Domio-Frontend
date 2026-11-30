import { Routes } from '@angular/router';
import { AuthShellComponent } from './components/auth/AuthShellComponent';
import { sessionGuard } from './guards/session.guard';
import { roleGuard } from './guards/role.guard';
import { authOnlyGuard } from './guards/auth-only.guard';


export const routes: Routes = [
    {
        path: 'products',
        loadComponent: () => import('./components/products/products-page').then(m => m.ProductsPageComponent),
        title: 'უძრავი ქონების განცხადებები საქართველოში | Domio',
        data: { seo: { description: 'დაათვალიერეთ გასაყიდი და გასაქირავებელი ბინები, სახლები და კომერციული ფართები საქართველოს მასშტაბით.' } }
    },
    {
        path: 'products/:id',
        loadComponent: () => import('./components/products/product-detail').then(m => m.ProductDetailComponent),
        title: 'უძრავი ქონების განცხადება | Domio',
        data: { seo: { description: 'ნახეთ უძრავი ქონების განცხადების ფოტოები, ფასი, მახასიათებლები და საკონტაქტო ინფორმაცია.' } }
    },
    {
        path: 'admin',
        canMatch: [roleGuard(['admin'])],
        canActivate: [roleGuard(['admin'])],
        loadComponent: () => import('./components/panels/admin-panel').then(m => m.AdminPanelComponent),
        title: 'ადმინისტრატორის პანელი | Domio',
        data: { seo: { description: 'Domio-ს ადმინისტრატორის სამუშაო სივრცე.', noIndex: true } }
    },
    {
        path: 'agent',
        canMatch: [roleGuard(['agent', 'admin'])],
        canActivate: [roleGuard(['agent', 'admin'])],
        loadComponent: () => import('./components/panels/agent-panel').then(m => m.AgentPanelComponent),
        title: 'აგენტის სამუშაო სივრცე | Domio',
        data: { seo: { description: 'მართეთ განცხადებები და მომხმარებელთან კომუნიკაცია Domio-ს აგენტის პანელში.', noIndex: true } }
    },
    {
        path: 'support',
        canMatch: [roleGuard(['support', 'admin'])],
        canActivate: [roleGuard(['support', 'admin'])],
        loadComponent: () => import('./components/panels/support-panel').then(m => m.SupportPanelComponent),
        title: 'მხარდაჭერის სამუშაო სივრცე | Domio',
        data: { seo: { description: 'Domio-ს მხარდაჭერის გუნდის სამუშაო სივრცე.', noIndex: true } }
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
                component: AuthShellComponent,
                title: 'ანგარიშში შესვლა | Domio',
                data: { seo: { description: 'შედით Domio-ს ანგარიშში და მართეთ თქვენი უძრავი ქონების განცხადებები.', noIndex: true } }
            },
            {
                path: '',
                component: AuthShellComponent,
                children: [
                    {
                        path: 'register',
                        canActivate: [authOnlyGuard],
                        loadComponent: () =>
                            import('./components/register/register').then(m => m.RegisterComponent),
                        title: 'ანგარიშის შექმნა | Domio',
                        data: { seo: { description: 'შექმენით Domio-ს ანგარიში და დაიწყეთ უძრავი ქონების ძიება ან განცხადების განთავსება.', noIndex: true } }
                    },
                    {
                        path: 'verify',
                        canActivate: [authOnlyGuard],
                        loadComponent: () =>
                            import('./components/verify/verify').then(m => m.VerifyComponent),
                        title: 'ელფოსტის დადასტურება | Domio',
                        data: { seo: { description: 'დაადასტურეთ თქვენი ელფოსტა Domio-ს ანგარიშის გასააქტიურებლად.', noIndex: true } }
                    }
                ]
            },
            {
                path: 'account',
                canActivate: [sessionGuard],
                loadComponent: () =>
                    import('./components/account/account').then(m => m.AccountComponent),
                title: 'ჩემი ანგარიში | Domio',
                data: { seo: { description: 'მართეთ თქვენი Domio ანგარიში და პირადი ინფორმაცია.', noIndex: true } }
            },
            {
                path: 'home',
                loadComponent: () =>
                    import('./components/home/home').then(m => m.Home),
                title: 'უძრავი ქონება საქართველოში — იპოვე შენი ადგილი | Domio',
                data: { seo: { description: 'იპოვეთ გასაყიდი და გასაქირავებელი ბინები, სახლები და კომერციული ფართები Domio-ზე.' } }
            },
        ]
    },
    {
        path: 'about',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: {
            siteInfoPage: 'about',
            seo: { description: 'გაიგეთ, როგორ ეხმარება Domio ადამიანებს უძრავი ქონების პოვნასა და განცხადებების გაზიარებაში.' }
        },
        title: 'ჩვენ შესახებ | Domio'
    },
    {
        path: 'help',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: {
            siteInfoPage: 'help',
            seo: { description: 'იპოვეთ პასუხები Domio-ს ანგარიშის, რეგისტრაციისა და უძრავი ქონების განცხადებების შესახებ.' }
        },
        title: 'დახმარება და ხშირად დასმული კითხვები | Domio'
    },
    {
        path: 'contact',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: {
            siteInfoPage: 'contact',
            seo: { description: 'დაუკავშირდით Domio-ს გუნდს უძრავი ქონების პლატფორმასთან დაკავშირებული კითხვებით.' }
        },
        title: 'კონტაქტი | Domio'
    },
    {
        path: 'terms',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: {
            siteInfoPage: 'terms',
            seo: { description: 'გაეცანით Domio-ს პლატფორმის გამოყენების პირობებს.' }
        },
        title: 'მომსახურების პირობები | Domio'
    },
    {
        path: 'privacy',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: {
            siteInfoPage: 'privacy',
            seo: { description: 'გაეცანით, როგორ ამუშავებს და იცავს Domio მომხმარებლის ინფორმაციას.' }
        },
        title: 'კონფიდენციალურობის პოლიტიკა | Domio'
    },
    {
        path: 'cookies',
        loadComponent: () =>
            import('./components/site-info/site-info').then(m => m.SiteInfoPage),
        data: {
            siteInfoPage: 'cookies',
            seo: { description: 'გაეცანით Domio-ს ბრაუზერის საცავის, cookies-ისა და თანხმობის პარამეტრებს.' }
        },
        title: 'ქუქი-ფაილების პოლიტიკა | Domio'
    },
    { path: '', pathMatch: 'full', redirectTo: 'auth/home' },
    { path: '**', redirectTo: 'auth/home' }
];