import { Routes, provideRouter, withInMemoryScrolling    } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {path:'', component: HomeComponent},
    {path:'search/:searchItem', component: HomeComponent},
    {path:'tag/:tag', component: HomeComponent}
];

export const appRouterProviders = [
  provideRouter(
    routes,
    withInMemoryScrolling({
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled'
    })
  )
];
