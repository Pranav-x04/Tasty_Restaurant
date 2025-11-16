import { Component, Inject } from '@angular/core';
import {MAT_DIALOG_DATA,MatDialogRef,} from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../../api.services';


@Component({
  selector: 'app-reservetable',
  standalone: false,
  templateUrl: './reservetable.html',
  styleUrl: './reservetable.css',
})


export class Reservetable {
  minDate: Date = new Date();
  title: string;
  bookingForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private matDialogRef: MatDialogRef<Reservetable>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private api: ApiService,
    private Bar: MatSnackBar
  ) {
    this.title = this.data?.title || (this.data?.reservationId ? 'Edit Reservation' : 'Add Reservation');
    let date = '';
    if (this.data?.bookingDate) {
      const rawDate = new Date(this.data.bookingDate);
      date = rawDate.toISOString().split('T')[0];
    }
    this.bookingForm = this.fb.group({
      name: [this.data?.name || '',[Validators.required,Validators.minLength(3),Validators.pattern('^[A-Za-z ]+$')]],
      email: [this.data?.email || '', [Validators.required, Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      mobile: [this.data?.mobileNumber || '',[Validators.required, Validators.minLength(8),Validators.maxLength(12), Validators.pattern('^[0-9]+$')]],
       members: [this.data?.totalMembers ?? null, Validators.required],
      bookingDate: [date, Validators.required],
    });
  }

  closeDialog() {
    this.matDialogRef.close();
  }
  openDialog() {}

  submitBooking(): void {
  if (!this.bookingForm.valid) {
    this.bookingForm.markAllAsTouched();
    console.log('Form is invalid. Please fill the form / fix the errors');
    return;
  }

  const bookingData = this.bookingForm.value;
  if (this.data?.reservationId) 
  {
   const updatedReservationData= {
    id:this.data.reservationId,
    reservationId: this.data.reservationId,
    name: bookingData.name,
    email: bookingData.email,
    mobileNumber: bookingData.mobile,
    totalMembers: bookingData.members,
    bookingDate: bookingData.bookingDate
  } 
    this.api.updateReservation(updatedReservationData).subscribe({
    next: (response) => 
    {
      this.Bar.open(response.message || 'Reservation updated', 'Close', 
      {
        duration: 3000,
      });
      this.matDialogRef.close('updated');
    },

    error: (err) => 
    {
      this.Bar.open(err.error || 'Update failed', 'Close', 
      {
        duration: 3000,
      });
    }

  });
} 

else {
  this.insertReservation(bookingData);
}
}

insertReservation(bookingData: any) {
  const userId = localStorage.getItem('userId'); // Get user ID from localStorage
  console.log("User ID from localStorage:", userId);
  
  const updatedData = {
    ...bookingData,
    userId: Number(userId) //Attach user ID to the reservation
  };

  this.api.insertReservations(updatedData).subscribe({
    next: (response) => {
      this.Bar.open(response.message, 'Close', { duration: 3000 });
      this.matDialogRef.close(response); //closes dialog
    },
    error: (err) => {
      this.Bar.open(err.error, 'Close', { duration: 3000 });
      console.error('Booking failed:', err);
    }
  });
}

}