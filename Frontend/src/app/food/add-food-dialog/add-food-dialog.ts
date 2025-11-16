import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-add-food-dialog',
  standalone:false,
  templateUrl: './add-food-dialog.html',
  styleUrl: './add-food-dialog.css'
})
export class AddFoodDialog {
  foodForm: FormGroup;

  previewImage: string = ''; //Stores the current value of the Image URL input 

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddFoodDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  )
  {
    this.foodForm = this.fb.group({
      image: ['', Validators.required],
      name: ['', Validators.required],
      calories: ['', Validators.required],
      protein: ['', Validators.required],
      reviews: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1)]],
      type: ['', Validators.required],
      category:['',Validators.required]
    });
    if (this.data) {
      this.foodForm.patchValue(this.data);
      this.previewImage = this.data.image;
    }

    this.foodForm.get('image')?.valueChanges.subscribe(value => {
      this.previewImage = value;
    });
  }

  onAdd() {
    this.foodForm.markAllAsTouched();
    if (this.foodForm.valid) {
      this.dialogRef.close(this.foodForm.value);
    }
  }
}
