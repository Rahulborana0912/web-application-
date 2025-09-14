import { Injectable, inject,signal } from '@angular/core';
import { Auth, user, User } from '@angular/fire/auth';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { from, Observable } from 'rxjs';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
import { userInterface } from './user.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  firebaseAuth = inject(Auth);
  firestore = inject(Firestore);
  user$ = user(this.firebaseAuth);
  currentUserSig = signal<userInterface | null | undefined>(undefined);

  login(email: string, password: string): Observable<void> {
    const promise = signInWithEmailAndPassword(this.firebaseAuth, email, password).then(() => {
      console.log('Login successful');
    }).catch((error) => {
      console.error('Login failed:', error);
    });

    return from(promise);
  }

  signup(email: string, password: string, username: string): Observable<void> {
   
    const promise = createUserWithEmailAndPassword(this.firebaseAuth, email, password).then(async (userCredential) => {
      console.log('Signup successful');
      await updateProfile(userCredential.user, { displayName: username });
      await this.saveUserData(userCredential.user);
    }).catch((error) => {
      console.error('Signup failed:', error);
    });

    return from(promise);
  }

  private async saveUserData(user: User) {
    const usersCollection = collection(this.firestore, 'users');
    await addDoc(usersCollection, {
      uid: user.uid,
      email: user.email,
      username: user.displayName,
      createdAt: new Date()
    });
  }
}



// import { Injectable, inject } from '@angular/core';
// import { Auth,user } from '@angular/fire/auth';
// import { error } from 'console';
// import { response } from 'express';
// import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
// import { from, Observable } from 'rxjs';
// import { catchError, map } from 'rxjs/operators';

// @Injectable({
//   providedIn: 'root',
// })
// export class AuthService {
//   firewbaseAuth = inject(Auth);
//   user$ = user(this.firewbaseAuth);
//   login(email: string, password: string): Observable<boolean> {
//     const promise = signInWithEmailAndPassword(this.firewbaseAuth, email, password);
//     return from(promise).pipe(
//       map(() => true),
//       catchError(() => {
//         console.error('login failed:', error);
//         return [false];
//       })
//     );
//   }

// //   signup(email: string, password: string): Observable<void> {
// //     const promise = createUserWithEmailAndPassword(this.firewbaseAuth, email, password).then(response => updateProfile( response.user, { displayName: email.split('@')[0] }));
// //     return from(promise).pipe(
// //       map(() => {}),
// //       catchError((error) => {
// //         console.error('Signup failed:', error);
// //         throw error; // Throw error to be caught in the component
// //       })
// //     );
// //   }
// }
