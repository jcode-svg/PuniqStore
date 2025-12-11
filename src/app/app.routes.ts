import { Routes, provideRouter, withInMemoryScrolling    } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ApiHomeComponent } from './home/api-home.component';
import { OfferComponent } from './offer/offer.component';
import { ThankYouComponent } from './thank-you/thank-you.component';

export const routes: Routes = [
    {path:'', component: HomeComponent},
    {path:'search/:searchItem', component: HomeComponent},
  {path:'tag/:tag', component: HomeComponent},
  // Demo route that uses API-backed component
  {path:'api', component: ApiHomeComponent},
  {path:'api/search/:searchItem', component: ApiHomeComponent},
  {path:'api/tag/:tag', component: ApiHomeComponent},
  {path:'offer', component: OfferComponent},
  {path:'thank-you', component: ThankYouComponent}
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
