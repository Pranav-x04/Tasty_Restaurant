import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})

//Protects Pages until logged in
export class AuthGuard implements CanActivate { //canActivate decides whether the route should load or not
  
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('userToken');
    if (token) {
      return true; // user is logged in (token is available)
    } else {
      this.router.navigate(['/login']); // redirect to login
      return false;
    }
  }
}


//protects after logged in
@Injectable({
  providedIn: 'root'
})
export class NoAuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('userToken');
    if (token) {
      this.router.navigate(['/dashboard']); // already logged in → redirect to dashboard
      return false;
    }
    return true; //allow to login/signup
  }
}

@Injectable({
  providedIn: 'root'
})
export class AdminBlockGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const role = localStorage.getItem('userRole');
    if (role === 'admin') {
      this.router.navigate(['/dashboard']); // or menu, or any safe place
      return false;
    }
    return true;
  }
}
