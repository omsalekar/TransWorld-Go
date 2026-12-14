import { Routes } from '@angular/router';

export const routes: Routes = [
  
  {
  path: '',
  title: 'Home',
  loadComponent: () => import('./features/home/home/home').then((m) => m.Home),
},
  {
    path: 'destinations',
    title: 'Destinations',
    loadComponent: () =>
      import('./features/destinations/destination-list/destination-list').then(
        (m) => m.DestinationList
      ),
  },
  {
    path: 'destinations/:id',
    title: 'Destination Details',
    loadComponent: () =>
      import('./features/destinations/destination-detail/destination-detail').then(
        (m) => m.DestinationDetail
      ),
  },
  {
    path: 'packages',
    title: 'Trip Packages',
    loadComponent: () =>
      import('./features/packages/package-list/package-list').then((m) => m.PackageList),
  },
  {
    path: 'packages/:id',
    title: 'Package Details',
    loadComponent: () =>
      import('./features/packages/package-detail/package-detail').then((m) => m.PackageDetail),
  },
  {
    path: 'corporate',
    title: 'Corporate Trips',
    loadComponent: () => import('./features/corporate/corporate/corporate').then((m) => m.Corporate),
  },
  {
    path: 'about',
    title: 'About Us',
    loadComponent: () => import('./features/contact/about/about').then((m) => m.About),
  },
  {
    path: 'contact',
    title: 'Contact Us',
    loadComponent: () => import('./features/contact/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'login',
    title: 'Login',
    loadComponent: () => import('./features/account/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    title: 'Register',
    loadComponent: () => import('./features/account/register/register').then((m) => m.Register),
  },
  {
    path: '**',
    title: 'Page Not Found',
    loadComponent: () =>
      import('./shared/components/not-found/not-found').then((m) => m.NotFound),
  },
  {
  path: 'wishlist',
  title: 'My Wishlist',
  loadComponent: () => import('./features/account/wishlist/wishlist').then((m) => m.Wishlist),
},
];