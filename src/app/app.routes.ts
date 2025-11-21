// En: src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/auth/register/register.page').then(m => m.RegisterPage),
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then(m => m.routes),
  },
  {
    path: 'place-detail/:id',
    loadComponent: () => import('./pages/place-detail/place-detail.page').then(m => m.PlaceDetailPage),
  },
  {
    path: 'plans',
    loadComponent: () => import('./pages/plans/plans.page').then( m => m.PlansPage)
  },
  {
    path: 'payment',
    loadComponent: () => import('./pages/payment/payment.page').then( m => m.PaymentPage),
  },
  {
    path: 'payment-success',
    loadComponent: () => import('./pages/payment-success/payment-success.page').then( m => m.PaymentSuccessPage)
  },
  { 
    path: 'reservations', 
    loadComponent: () => import('./pages/reservations/reservations.page').then( m => m.ReservationsPage) 
  },
  { 
    path: 'notifications', 
    loadComponent: () => import('./pages/notifications/notifications.page').then( m => m.NotificationsPage) 
  },
  { 
    path: 'messaging', 
    loadComponent: () => import('./pages/messaging/messaging.page').then( m => m.MessagingPage) 
  },
  { 
    path: 'about', 
    loadComponent: () => import('./pages/about/about.page').then( m => m.AboutPage) 
  },
  {
    path: 'itinerary',
    loadComponent: () => import('./pages/itinerary/itinerary.page').then( m => m.ItineraryPage)
  },
  {
    path: 'payment-qr',
    loadComponent: () => import('./pages/payment-qr/payment-qr.page').then( m => m.PaymentQrPage)
  },
  {
    path: 'chat/:id',
    loadComponent: () => import('./pages/chat/chat.page').then( m => m.ChatPage)
  },
  {
    path: 'generated-route',
    loadComponent: () => import('./pages/generated-route/generated-route.page').then( m => m.GeneratedRoutePage)
  },
];
