import { Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { confrimDialog } from '../confrimDialog/confirm-dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(private router:Router, private snackBar:MatSnackBar,private dialog:MatDialog){}
  showDropdown = false;
  
  get menuLabel(): string {
    return localStorage.getItem('userRole') === 'admin'?'Manage Food Menu' : 'Food Menu';
  }
  
  @ViewChild('sidenav') sidenav!: MatSidenav;

  //For Mobile,Tab screens
  openSidenav(): void {
    this.sidenav.open();
  }

  closeSidenav(): void {
    this.sidenav.close();
  }

  //For hiding the comps in Navbar 
  get userRole(): string | null {
  return localStorage.getItem('userRole');
  }
  get isLoggedIn(): boolean {
    return !!localStorage.getItem('userToken'); //Checks if the user is logged in or no ,
  } // if a token is saved in localStorage (meaning the user logged in), it returns true. or false

  //For Logout
  logout(): void {
  localStorage.removeItem('userToken');//removes the token from localstorage
  localStorage.removeItem('userId');//removes id 
  localStorage.removeItem('userRole');
  this.router.navigate(['/login']);

  this.snackBar.open('Logged out successfully', 'Close', 
  {
    duration: 3000,
    verticalPosition: 'top'
  });
}


//Reusing the Delete-dialog
openLogoutDialog(): void {
  const dialogRef = this.dialog.open(confrimDialog, 
    {
    width: '300px',
    data: {
      title: 'Confirm Logout',
      message: 'Are you sure you want to logout?',
      confirmText: 'Logout',
      confirmColor: 'primary'
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.logout();
    }

  });
}


}
