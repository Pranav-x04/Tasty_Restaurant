import { Component } from '@angular/core';
import { ApiService } from '../../api.services';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { allCountries} from 'country-telephone-data';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
    countries = allCountries;
  constructor(private api: ApiService, private snackBar: MatSnackBar) {}
  public submitted = false;
  signup = {
    fname: '',
    lname: '',
    country_code: '+91',
    mobile: '',
    email: '',
    password: '',
  };

  onSignUp(form: NgForm) {
    this.submitted = true;
    Object.values(form.controls).forEach((control) => {
    control.markAsTouched();
    });
  
    if (form.invalid) {
      return;
    }

    if (form.valid) {
      this.api.registerUser(this.signup).subscribe({
        next: (res) => {
          console.log('✅ User Registered:', res);
          form.resetForm();
          this.submitted = false;
          this.snackBar.open('✅ Signed up successfully!', 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
          });
        },
        
        error: (err) => console.error('❌ Registration failed:', err),
      });
    }
  }
}
