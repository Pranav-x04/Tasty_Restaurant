import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-coupon-dialog',
  standalone:false,
  templateUrl: './coupon-dialog.html',
  styleUrl: './coupon-dialog.css'
})
export class CouponDialog {
  couponForm!: FormGroup;
   constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CouponDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this.couponForm = this.fb.group({
      code: [this.data?.coupon?.code || '', Validators.required],
      discount_percent: [
        this.data?.coupon?.discount_percent || '',
        [Validators.required, Validators.min(1), Validators.max(100)]
      ],
      expiry_date: [this.data?.coupon?.expiry_date ? new Date(this.data.coupon.expiry_date) : '', Validators.required],
      is_active: [this.data?.coupon?.is_active ?? 1]
    });
  }

  onSubmit() {
    if (this.couponForm.invalid) return;
    const formData = { ...this.couponForm.value, id: this.data?.coupon?.id };
    this.dialogRef.close(formData); // send data back to parent
  }
}
