import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Reservetable } from './reservetable/reservetable';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})

export class Dashboard implements OnInit {
 
  isLoggedIn: any;
  constructor(
    private matDialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit() {
  const token = localStorage.getItem('userToken');
  this.isLoggedIn = token && !this.isTokenExpired();

  if (token && !this.isLoggedIn) 
  {
    // Token expired → auto logout
    localStorage.removeItem('userToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    this.snackBar.open('Session expired. You have been logged out.', 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
    });
  }
  console.log('Dashboard loaded');
}

  reserveTable() {
    this.openReserveDialog();
  }//activates when the user clicks the reserve btn 

  openReserveDialog() 
  {
    if (!this.isLoggedIn) 
    {
      this.snackBar.open('Please login to reserve table', 'Close', {
        duration: 3000,
      });//executes when the token is expired or not logged in
      localStorage.setItem('openDialog', 'true');//flag: used to remember the user who is tried to reserve a table
      this.router.navigate(['/login'], {//nav to login for the user to logging in
      queryParams: { returnUrl: '/dashboard' },//After successful login, takes the user back to the dashboard.
      }); //executes when the IF is valid(token expired) redirects to login page 
      return;
    }//if blck ends.

    this.matDialog.open(Reservetable, {
      disableClose: true, //for blocking the click outside the dialog
      width: '800px',
      data: { title: 'Reserve Table' },
    });//if the user is logged in i will open the reserveTable dialog
  }

  isTokenExpired(): boolean { //(This func returns boolean value) Returns true -> token is expired or invalid , Returns false -> token is valid             

    const token = localStorage.getItem('userToken');// gets the token from browser local storage
    if (!token) return true;//returns true if the token doesn't expire.
    try {//if the token is available ,this try block executes for checking out the token is expired or not.
      const decoded: any = jwtDecode(token);//decodes the token
      const exp = decoded.exp; //Retrives the expiry time(in secs)
      const currentTime = Math.floor(Date.now() / 1000);
      return exp < currentTime; //expiry time is less thn currTime the token is expired
    } 
    catch (e) {
      return true;
    }//if any errors or token corrupted returns token is expired
  }
}
