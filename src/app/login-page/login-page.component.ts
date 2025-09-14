// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
// import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from '@angular/fire/auth';
// //import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { AngularFireAuth } from '@angular/fire/auth';
// import { Router } from '@angular/router';
// import { Observable } from 'rxjs';

// @Component({
//   standalone: true,
//   imports: [CommonModule, FormsModule, ReactiveFormsModule,],
//   selector: 'app-login-page',
//   templateUrl: './login-page.component.html',
//   styleUrls: ['./login-page.component.css'],
// })
// export class LoginPageComponent {
//   loginForm: FormGroup;
//   signupForm: FormGroup;
//   isLoginMode: boolean = true;  // Initialize the mode

//   constructor(
//     private fb: FormBuilder,
//     private afAuth: AngularFireAuth,
//     private router: Router
//   ) {
//     // Initialize forms
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]]
//     });

//     this.signupForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]],
//       confirmPassword: ['', [Validators.required, this.passwordMatchValidator]]
//     });
//   }

//   // Validator for password confirmation
//   passwordMatchValidator(control: FormGroup): { [key: string]: boolean } | null {
//     return control.get('password').value === control.get('confirmPassword').value ? null : { 'mismatch': true };
//   }

//   toggleMode() {
//     this.isLoginMode = !this.isLoginMode;
//   }

//   onSubmit() {
//     if (this.isLoginMode) {
//       this.login();
//     } else {
//       this.signup();
//     }
//   }

//   

//   async signup() {
//     const { email, password } = this.signupForm.value;
//     try {
//       await this.afAuth.createUserWithEmailAndPassword(email, password);
//       this.router.navigate(['/']);  // Redirect to home after signup
//     } catch (error) {
//       console.error('Signup error:', error);
//     }
//   }
// }

import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { inject } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AuthService } from 'app/auth.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [ReactiveFormsModule, CommonModule, FormsModule, RouterModule, HttpClientModule],
})
export class LoginPageComponent {
  fb = inject(FormBuilder);
  http = inject(HttpClient);
  router = inject(Router);
  authService = inject(AuthService);
  
  loginForm = this.fb.nonNullable.group({
    email: ['', Validators.required,Validators.email],
    password: ['', Validators.required,Validators.minLength(6),],
  });
  signupForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    email: ['', Validators.required, Validators.email],
    password: ['', Validators.required, Validators.minLength(6)],
  });
  loginErrorMessage: string | null = null;
  signupErrorMessage: string | null = null;
  isLoginMode = true;

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
  }
  onsubmitLogin(): void {
    if (this.loginForm.invalid) {
      this.loginErrorMessage = 'Please fill in all required fields.';
      return;
    }
    this.loginErrorMessage = null;
    const rawform = this.loginForm.getRawValue();
    this.authService.login(rawform.email, rawform.password)
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.loginErrorMessage = error.message;
        },
      });
  }

  onsubmitSignup(): void {
    if (this.signupForm.invalid) {
      this.signupErrorMessage = 'Please fill in all required fields.';
      return;
    }
    this.signupErrorMessage = null;
    const rawform = this.signupForm.getRawValue();
    this.authService.signup(rawform.email, rawform.password, rawform.username)
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.signupErrorMessage = error.message;
        },
      });
  }
}
