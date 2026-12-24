import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Static public pages: prerender once during the build.
  { path: 'login', renderMode: RenderMode.Prerender },
  { path: 'register', renderMode: RenderMode.Prerender },
  { path: 'forgetpassword', renderMode: RenderMode.Prerender },

  // Auth-protected pages: render in the browser because authentication
  // and user data depend on the JWT stored in localStorage.
  { path: 'cart', renderMode: RenderMode.Client },
  { path: 'wishlist', renderMode: RenderMode.Client },
  { path: 'checkout/:id', renderMode: RenderMode.Client },
  { path: 'allorders', renderMode: RenderMode.Client },
  { path: 'account', renderMode: RenderMode.Client },
  { path: 'change-password', renderMode: RenderMode.Client },

  // Dynamic public catalog pages: server-render for fresh prices, stock,
  // and SEO without exposing the private pages to SSR.
  { path: '', renderMode: RenderMode.Server },
  { path: 'shop', renderMode: RenderMode.Server },
  { path: 'shop/:slug/:id', renderMode: RenderMode.Server },
  { path: 'brands', renderMode: RenderMode.Server },
  { path: 'brands/:id', renderMode: RenderMode.Server },
  { path: 'categories', renderMode: RenderMode.Server },
  { path: 'categories/:slug/:id', renderMode: RenderMode.Server },

  // Unknown routes: serve through SSR and then let the client router
  // apply the existing wildcard redirect.
  { path: '**', renderMode: RenderMode.Server },
];
