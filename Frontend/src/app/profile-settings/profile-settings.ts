import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ApiService } from '../api.services';
import { allCountries} from 'country-telephone-data';

@Component({
  selector: 'app-profile-settings',
  standalone: false,
  templateUrl: './profile-settings.html',
  styleUrl: './profile-settings.css',
})
export class ProfileSettings implements OnInit {
  countries = allCountries;
  isEditMode = false;

  settingsForm!: FormGroup; //makes sures it initializes
  userId: any;
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private router: Router,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    this.settingsForm = this.fb.group({
      fname: [{ value: ''}],
      lname: [{ value: ''}],
      email: [{ value: ''}],
      country_code: [{value:''}], 
      mobile: [{ value: ''}],
      streetAddress: [{ value: '' }],
      landmark: [{ value: '' }],
      pincode: [{ value: '' }],
      city: [{ value: '' }],
    });
    this.userId = localStorage.getItem('userId');
    this.getUserProfile();
  }

  toggleEdit(): void {
    this.isEditMode = !this.isEditMode;
  }

  getUserProfile() {
    if (this.userId) {
      this.api.getUserById(this.userId).subscribe((user) => {
        this.settingsForm.patchValue({
          fname: user.first_name,
          lname: user.last_name,
          email: user.email,
          country_code: user.country_code,
          mobile: user.mobile,
          streetAddress: user.streetAddress,
          landmark: user.landmark,
          pincode: user.pincode,
          city: user.city
        });
      });
    }
  }

  onSubmit(): void {
    if (this.settingsForm.valid) {
      const updatedData = this.settingsForm.getRawValue();
      // Remove keys with empty values
      updatedData.userId = this.userId;

      Object.keys(updatedData).forEach((key) => {
        if (
          updatedData[key] === '' ||
          updatedData[key] === null ||
          updatedData[key] === undefined
        ) {
          delete updatedData[key];
        }
      });
      this.api.updateUserProfile(updatedData)
        .subscribe(() => {
          this.snackBar.open('Profile updated successfully!', 'Close', {
            duration: 3000,
          });
          this.router.navigate(['/dashboard']);
        });
    }
  }
}
