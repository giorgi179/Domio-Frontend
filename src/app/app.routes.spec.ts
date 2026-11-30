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
});
