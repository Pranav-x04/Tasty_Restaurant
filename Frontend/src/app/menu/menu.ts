import { Component } from '@angular/core';
import { AddFoodDialog } from '../food/add-food-dialog/add-food-dialog';
import { confrimDialog } from '../confrimDialog/confirm-dialog';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from '../api.services';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Cart } from '../services/cart';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  selectedType: string = 'Veg'; // default value
  selectedSubCategory: string = ''; //Filter
  sortOrder: string = ''; // high to low OR low to high
  searchTerm = ''; //For Searching
  vegDishes: any[] = [];
  nonVegDishes: any[] = []; //for Splitting into types
  filteredVegDishes: any[] = [];
  filteredNonVegDishes: any[] = [];
  totalItems = 0; // total menu items (from backend)
  pageSize = 5; // how many items per page (can change via paginator)
  currentPage = 1; //which page the user is currently on.


  constructor(
    private dialog: MatDialog,
    private api: ApiService,
    private snackBar: MatSnackBar,
    private cartService:Cart
  ) { }

  get isAdmin(): boolean {
    return localStorage.getItem('userRole') === 'admin';
  }
  
  get isCustomer():boolean
  {
    return localStorage.getItem('userRole') === 'customer';
  }

  ngOnInit() {
    this.getMenuQuery();
  }
  
  menuBodyHeightStyle(): Object {
  // Calculate height dynamically based on viewport minus header and paginator
  const headerHeight = 200; //headerbar + toggle btn height in px
  const paginatorHeight = 80; // paginator height
  const height = window.innerHeight - headerHeight - paginatorHeight;
                 //height of the entire browser viewport
  return {
    height: height + 'px',
    maxHeight: height + 'px',
    overflowY: 'auto'
  };
 }
  
  onCategoryChange(type: string) {
    this.selectedType = type;// updates the selected toggle
    this.currentPage = 1; //resets page to 1
    this.getMenuQuery();//fetches filtered data
  }

  openAddFoodDialog() {
    const dialogRef = this.dialog.open(AddFoodDialog, {
      width: '1000px',
      data: {
        title: 'Add a New Dish',
        button: 'Add',
      },
    });

    dialogRef.afterClosed().subscribe((newDish) => {
      if (newDish) {
        this.api.addMenuItem(newDish).subscribe({
          next: (res) => {
            this.snackBar.open('Dish added successfully!', 'Close', {
              duration: 3000,
            });
            if (newDish.type === 'Veg') {
              this.vegDishes.push(newDish);
            } else {
              this.nonVegDishes.push(newDish);
            }
            this.getMenuQuery();
          },
          error: (err) => console.error('Error adding menu item:', err),
        });
      }
    });
  }

  editFood(dish: any) {
    const dialogRef = this.dialog.open(AddFoodDialog, {
      width: '800px',
      data: {
        ...dish,
        title: 'Update Dish',
        button: 'Update',
      },
    });

    dialogRef.afterClosed().subscribe((updatedDish) => {
      if (updatedDish) {
        updatedDish.id = dish.id;
        this.snackBar.open('Dish updated successfully!', 'Close', {
          duration: 3000,
        });

        this.api.updateMenuItem(updatedDish).subscribe({
          next: (res) => {
            console.log('Menu item updated:', res);
            // Update dish in local array
            let targetArray =
              updatedDish.type === 'Veg' ? this.vegDishes : this.nonVegDishes;
            const index = targetArray.findIndex((item) => item.id === dish.id);
            if (index > -1) {
              targetArray[index] = updatedDish;
            }
            this.getMenuQuery();
          },
          error: (err) => console.error('Error updating menu item:', err),
        });
      }
    });
  }

  deleteFood(dish: any) {
    const dialogRef = this.dialog.open(confrimDialog, {
      width: '400px',
      data: {
        title: 'Delete Dish',
        message: `Are you sure you want to delete "${dish.name}"?`,
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.api.deleteMenuItem(dish.id).subscribe({
          next: () => {
            this.snackBar.open('Dish deleted successfully!', 'Close', {
              duration: 3000,
            });
            if (dish.type === 'Veg') {
              this.vegDishes = this.vegDishes.filter(
                (item) => item.id !== dish.id
              );
            } else {
              this.nonVegDishes = this.nonVegDishes.filter(
                (item) => item.id !== dish.id
              );
            }
            this.getMenuQuery();
          },
          error: (err) => console.error('Error deleting menu item:', err),
        });
      }
    });
  }

  
  getMenuQuery() {
    const params = {
      page: this.currentPage,//Takes the current page number from the paginator.
      limit: this.pageSize,//Defines how many items per page 
      type: this.selectedType, //Veg/Non-Veg
      category: this.selectedSubCategory || null,//Eg:Starters , Main Course etcc.. or Null
      sortOrder: this.sortOrder || null,//Sort by Price asc or desc or else Null
      search: this.searchTerm?.trim() || ''//For search
    };

    this.api.getMenuQuery(params).subscribe((res) => {
      this.totalItems = res.total;//Sets the component’s totalItems property frm backend
      //used by the MatPaginator to calculate how many pages exist.
      if (this.selectedType === 'Veg') {
        this.filteredVegDishes = res.data;
      }
      else {
        this.filteredNonVegDishes = res.data;
      }
    });
  }

 
  onPageChange(event: any) {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.getMenuQuery(); // Refetch based on new page
  }//Triggered when user changes page or page size.
   
  
  addToCart(dish: any, cartPage?: any) {
  this.cartService.addToCart(dish);

  if (cartPage) {
    cartPage.openCart();
  } 
  else {
    console.error("CartPage reference is missing!");
  }
}
}

