import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.services';
import { MatDialog } from '@angular/material/dialog';
import { Reservetable } from '../dashboard/reservetable/reservetable';
import { confrimDialog } from '../confrimDialog/confirm-dialog';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-table-reservations',
  standalone: false,
  templateUrl: './table-reservations.html',
  styleUrl: './table-reservations.css',
})
export class TableReservations {
  
  displayedColumns: string[] = 
  [ 'id',
    'name',
    'mobileNumber',
    'email',
    'totalMembers',
    'bookingDate',
    'actions'];

  dataSource: any[] = [];

  constructor(private api: ApiService, private dialog: MatDialog) {}
  
  ngOnInit(): void {
    const userId = localStorage.getItem('userId'); // Gets logged-in user ID from Login
    this.api.getReservations(userId).subscribe({//sends the req to backend with userID
      next: (data) => {
        this.dataSource = data; //Show user's reservations based on the id(UserId)
      },
      error: (err) => {
        console.error('Failed to load reservations:', err);
      },
    });
  }


  openEditDialog(element: any) {
    const dialogRef = this.dialog.open(Reservetable, {
      width: '600px',
      data: {
        ...element,
        title: 'Edit Reservation',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'updated') {
        const userId = localStorage.getItem('userId'); //<>
        this.api.getReservations(userId).subscribe({
          next: (data) => (this.dataSource = data),
          error: (err) => console.error('Failed to refresh reservations:', err),
        });
      }
    });
  }

  openDeleteDialog(element: any): void {
    const dialogRef = this.dialog.open(confrimDialog, {
    width: '400px',
    data: {
      title:'Delete Reservation ?',
      message: 'Are you sure you want to delete this reservation ID: ${element.reservationId}?',
      reservationId: element.reservationId,
    },
  });


    dialogRef.afterClosed().subscribe((result) => {
      const data = {
        id: element.reservationId,
      };
      if (result === true) {
        this.api.deleteReservation(data).subscribe({
          next: () => {
            const userId = localStorage.getItem('userId'); //<>
            this.api.getReservations(userId).subscribe((data) => {
              this.dataSource = data;
            });
          },
          error: (err) => console.error('Error deleting reservation:', err),
        });
      }
    });
  }
}
