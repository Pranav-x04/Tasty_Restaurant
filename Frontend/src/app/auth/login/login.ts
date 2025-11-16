import { Component } from '@angular/core';
import { ApiService } from '../../api.services';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  emailError: string = '';
  passwordError: string = '';
  hidePassword: boolean = true;

  constructor(
    private api: ApiService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  login = { email: '', password: '' };

  onLogin(form: NgForm) {
    if (form.invalid) return; //stops if forms is invalid eg:empty,wrong pattern.

    this.api.loginUser(this.login).subscribe({
      //subs to api service (.loginUser)
      next: (res) => {
        console.log('Login Success:', res);
        localStorage.setItem('userToken', res.token); //shows the token from the backend
        localStorage.setItem('userId', res.user.id); //SETS the userid to local storage
        console.log('Snackbar should show success');
        this.snackBar.open('✅ Logged in successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
        }); //opens snack bar to notify the successful registration

        //redirect home page
        const returnUrl =
          this.route.snapshot.queryParams['returnUrl'] || '/dashboard'; //It’s used right after login to take the user to the right page
        this.router.navigate([returnUrl]);
      },

      error: (err) => {
        console.error('❌ Login failed:', err);
        // Catch errors from backend and convert them to lowercase to make string checks easier
        const message = (err.error?.error || '').toLowerCase();

        // Clear any previous error messages before setting new ones
        this.emailError = '';
        this.passwordError = '';


        // Set the appropriate error message based on the backend response   
        if (message.includes('invalid password')) {
          this.passwordError = 'Password is incorrect';
        } else if (message.includes('invalid email')) {
          this.emailError = 'Email is incorrect';
        } else {
          this.passwordError = 'Login failed. Try again later.';
        }
        console.log('Snackbar should show error:', this.emailError || this.passwordError);
        this.snackBar.open(this.emailError || this.passwordError, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      },
    });
  }
}
