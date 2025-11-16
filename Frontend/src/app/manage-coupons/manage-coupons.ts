import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../api.services';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CouponDialog } from './coupon-dialog/coupon-dialog';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-manage-coupons',
  standalone: false,
  templateUrl: './manage-coupons.html',
  styleUrl: './manage-coupons.css',
})
export class ManageCoupons {
  
  editing = false; // track if editing existing coupon
  selectedCouponId: number | null = null;
  coupons: any[] = []; // Store coupons for table
  displayedColumns: string[] = ['code', 'discount_percent','expiry_date','is_active','actions',];

  constructor(
   private dialog: MatDialog,
    private api: ApiService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.fetchCoupons();
  }

  openCouponDialog(coupon?: any) {
  const dialogRef = this.dialog.open(CouponDialog, {
    width: '400px',
    data: coupon ? { coupon, editing: true } : { editing: false }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      if (result.id) {
        // Update
        this.api.updateCoupon(result).subscribe({
          next: () => {
            this.snackBar.open('Coupon updated!', 'Close', { duration: 3000 });
            this.fetchCoupons();
          },
          error: () => this.snackBar.open('Failed to update coupon', 'Close', { duration: 3000 })
        });
      } else {
        // Create
        this.api.createCoupon(result).subscribe({
          next: () => {
            this.snackBar.open('Coupon created!', 'Close', { duration: 3000 });
            this.fetchCoupons();
          },
          error: () => this.snackBar.open('Failed to create coupon', 'Close', { duration: 3000 })
        });
      }
    }
  });
}
  

// Delete coupon
deleteCoupon(id: number) {
  if (!confirm('Are you sure you want to delete this coupon?')) return;

  this.api.deleteCoupon({ id }).subscribe({
    next: () => {
      this.snackBar.open('Coupon deleted!', 'Close', { duration: 3000 });
      this.fetchCoupons(); // refresh table after deletion
    },
    error: () => this.snackBar.open('Failed to delete coupon', 'Close', { duration: 3000 })
  });
}

  

  fetchCoupons() {
    this.api.getCoupons().subscribe({
      next: (res: any) => (this.coupons = res),
      error: () =>
        this.snackBar.open('Failed to load coupons', 'Close', {
          duration: 3000,
        }),
    });
  }
}
