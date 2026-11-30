import { Route } from '@angular/router';
import { routes } from './app.routes';

function pageRoutes(config: Route[]): Route[] {
  return config.flatMap(route => [
    ...(route.children?.length ? [] : route.loadComponent || route.component ? [route] : []),
    ...pageRoutes(route.children ?? [])
  ]);
}

describe('routes SEO titles', () => {
  it('gives every page a distinct title', () => {
    const titles = pageRoutes(routes).map(route => route.title).filter((title): title is string => typeof title === 'string');

    expect(titles.length).toBe(pageRoutes(routes).length);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('registers the public cookie policy page', () => {
    const cookieRoute = pageRoutes(routes).find(route => route.path === 'cookies');
    expect(cookieRoute?.data?.['siteInfoPage']).toBe('cookies');
    expect(cookieRoute?.title).toBe('ქუქი-ფაილების პოლიტიკა | Domio');
  });

  it('keeps protected panels behind their role guards', () => {
    const adminRoute = routes.find(route => route.path === 'admin');
    const agentRoute = routes.find(route => route.path === 'agent');
    const supportRoute = routes.find(route => route.path === 'support');

    expect(adminRoute?.canMatch).toBeDefined();
    expect(adminRoute?.canActivate).toBeDefined();
    expect(agentRoute?.canMatch).toBeDefined();
    expect(agentRoute?.canActivate).toBeDefined();
    expect(supportRoute?.canMatch).toBeDefined();
    expect(supportRoute?.canActivate).toBeDefined();
  });

  it('registers the complete router surface including nested auth and parameter routes', () => {
    expect(routes.map(route => route.path)).toEqual(expect.arrayContaining([
      'products',
      'products/:id',
      'admin',
      'agent',
      'support',
      'auth',
      'about',
      'help',
      'contact',
      'terms',
      'privacy',
      'cookies',
      '',
      '**'
    ]));

    const authRoute = routes.find(route => route.path === 'auth');
    const authSurface = [
      ...(authRoute?.children ?? []).flatMap(route =>
        route.children?.length ? route.children.map(child => child.path) : [route.path]
      )
    ];
    expect(authSurface).toEqual(expect.arrayContaining([
      '',
      'login',
      'register',
      'verify',
      'account',
      'home'
    ]));
  });
});
