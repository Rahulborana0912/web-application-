 import { Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
import { AboutComponent } from './about/about.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { PlacesComponent } from './places/places.component';
export const routes: Routes = [
  { path: '', redirectTo: '/Home', pathMatch: 'full' },
  { path: 'Home', component: UsersListComponent },
  { path: 'Blogs', component: AboutComponent },
  { path:'login',component:LoginPageComponent},
  { path:'place/:name',component: PlacesComponent  }
];