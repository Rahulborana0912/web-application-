import { Component, inject, OnInit } from '@angular/core';
// Adjust path if needed
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
//import { firebaseStandaloneFn } from './firebase-standalone';
import { RouterOutlet } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
import { HeaderComponent } from "./header/header.component";
import { FooterComponent } from "./footer/footer.component";
import { FirebaseApp } from '@angular/fire/app';
import { LoginPageComponent } from "./login-page/login-page.component";
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  //providers: [Auth] 
})
export class AppComponent  {
  title = 'Web-Application';
    // Example: Using Authentication
  //   constructor(private auth: Auth) {}

  // signInWithEmail(email: string, password: string): void {
  //   signInWithEmailAndPassword(this.auth, email, password)
  //     .then((userCredential) => {
  //       console.log('User signed in:', userCredential);
  //     })
  //     .catch((error) => {
  //       console.error('Error signing in:', error);
  //     });
  // }
  // addTodo(todoText: string): void {
  //   console.log('Todo added:', todoText);
  // }
 
}
