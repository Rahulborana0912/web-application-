// import { bootstrapApplication } from '@angular/platform-browser';
// import { appConfig } from './app/app.config';
// import { AppComponent } from './app/app.component';
// import { provideRouter, RouterModule, Routes } from '@angular/router';
// import { UsersListComponent } from './app/users-list/users-list.component';
// import { AboutComponent } from './app/about/about.component';
// // firebase
// import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
// import { provideAuth, getAuth } from '@angular/fire/auth';
// import { provideFirestore, getFirestore } from '@angular/fire/firestore';
// import { provideStorage, getStorage } from '@angular/fire/storage';
// import { importProvidersFrom } from '@angular/core';
// import { firebaseConfig } from './firebase.config';
// import { LoginPageComponent } from 'app/login-page/login-page.component';
// // Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional

// // Define routes
// const routes: Routes = [
//   { path: '', redirectTo: '/Home', pathMatch: 'full' },
//   { path: 'Home', component: UsersListComponent },
//   { path: 'About', component: AboutComponent },
//   { path: 'login',component: LoginPageComponent}
// ];

// // Bootstrap Angular application
// bootstrapApplication(AppComponent, {
//   providers: [
//     provideRouter(routes), RouterModule,
//     provideFirebaseApp(() => initializeApp(firebaseConfig)),
//    // provideAuth(() => getAuth()),
//     provideFirestore(() => getFirestore()),
//     importProvidersFrom(
//       // provideFirebaseApp(() => initializeApp(firebaseConfig)),
//       // provideAuth(() => getAuth()),
//       // provideFirestore(() => getFirestore())
//     )
//   ]
// }).catch((err) => console.error(err));

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideRouter, RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './app/users-list/users-list.component';
import { AboutComponent } from './app/about/about.component';
import { PlacesComponent } from './app/places/places.component';
// firebase
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideStorage, getStorage } from '@angular/fire/storage';
import { importProvidersFrom } from '@angular/core';
import { firebaseConfig } from './firebase.config';
import { LoginPageComponent } from './app/login-page/login-page.component'; // Import LoginPageComponent
//import { AngularFireModule } from '@angular/fire';  // Import AngularFireModule
import { AngularFireAuthModule } from '@angular/fire/compat/auth';  
import {  HttpClient, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { TopbarComponent } from 'app/topbar/topbar.component';
// Define routes
const routes: Routes = [
  { path: '', redirectTo: '/Home', pathMatch: 'full' },
  { path: 'Home', component: UsersListComponent },
  { path: 'Blogs', component: AboutComponent },
  { path:'login',component:LoginPageComponent},
  { path: 'About', component: AboutComponent },
  {path :'place/:name',component:PlacesComponent},
 
];

// Bootstrap Angular application
bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),RouterModule,
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),
    importProvidersFrom(
      HttpClientModule,
        AngularFireAuthModule,  // Import AngularFireAuthModule 
      // Uncomment if needed
      // provideAuth(() => getAuth()),
      // provideFirestore(() => getFirestore())
    ),
     
  ]
}).catch((err) => console.error(err));
