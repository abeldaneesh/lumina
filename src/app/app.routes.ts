import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { Items } from './items/items';
import { ItemDetailsComponent } from './item-details/item-details.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: Items },
  { path: 'products/:id', component: ItemDetailsComponent },
  { path: 'items', redirectTo: 'products', pathMatch: 'full' },
  { path: 'items/:id', redirectTo: 'products/:id' },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
