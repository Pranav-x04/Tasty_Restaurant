import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from './config';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  url = API_CONFIG.BASE_URL;
  constructor(private http: HttpClient) { }


  //reserveTable
  getReservations(userId: string | null) {
    return this.http.post<any[]>(
      this.url + '/getTableReservations',
      { userId },
    );
  } //fetch the reservations

  insertReservations(reservationData: any) {
    return this.http.post<any>(
      this.url + '/insertReservations',
      reservationData,
    );
  }//add new reservation

  updateReservation(data: any): Observable<any> {
    return this.http.put(
      this.url + '/updateReservation',
      data,
    );
  }//update the exisiting reservation

  deleteReservation(data: any) {
    return this.http.delete(this.url + '/deleteReservation', {
      body: data,
    });
  }// to delete any particular reservation



  //Login & Sign up
  registerUser(userData: any): Observable<any> {
    return this.http.post<any>(this.url + '/registerUser', userData);
  }//signup

  loginUser(credentials: any) {
    return this.http
      .post<any>(this.url + '/loginUser', credentials, {
        withCredentials: true, // allows session cookies if used
      })
      .pipe(
        tap((res: any) => {
          localStorage.setItem('userToken', res.token);
          localStorage.setItem('userRole', res.user?.userRole); // store role
        })
      );
  }

  //profileSettings
  getUserById(userId: string) {
    return this.http.post<any>(this.url + '/getUserProfile', { userId });
  }
  
  updateUserProfile(profileData: any): Observable<any> {
    return this.http.put<any>(this.url + '/updateUserProfile', profileData);
  }

  //Menu
  addMenuItem(dishData: any): Observable<any> {
    return this.http.post<any>(
      this.url + '/addMenu',dishData,);
  }

  getMenu(): Observable<any[]> {
    return this.http.get<any[]>(this.url + '/getMenu');
  }

  updateMenuItem(dishData: any): Observable<any> {
    return this.http.put<any>(
      this.url + '/updateMenu',
      dishData);
  }

  deleteMenuItem(id: number): Observable<any> {
    return this.http.delete<any>(this.url + '/deleteMenu', {
      body: { id }
    });
  }

  //Filter , Search , Paginator
  getMenuQuery(params: any): Observable<any> {
    return this.http.post<any>(this.url + '/getMenuQuery', params);
  }

  //Cart Query
  getCart(userId: number) {
    return this.http.post<any[]>(this.url + '/getCart', { user_id: userId });
  }

  addToCart(userId: number, menuId: number, quantity: number) {
    return this.http.post(this.url + '/addToCart', {
      user_id: userId,
      menu_id: menuId,
      quantity
    });
  }

  incrementItem(userId: number, menuId: number) {
    return this.http.put<any>(this.url + '/incrementItem', {
      user_id: userId,
      menu_id: menuId,
    });
  }

  decrementItem(userId: number, menuId: number) {
    return this.http.put<any>(this.url + '/decrementItem', {
      user_id: userId,
      menu_id: menuId,
    });
  }

  removeCartItem(userId: number, menuId: number) {
    return this.http.delete<any>(this.url + '/removeCartItem', {
      body: { user_id: userId, menu_id: menuId },
    });
  }

  clearCart(userId: number) {
    return this.http.delete<any>(this.url + '/clearCart', {
      body: { user_id: userId },
    });
  }

  // Place Order API
placeOrder(orderData: any) {
  return this.http.post<any>(this.url + '/placeOrder', orderData);
}



// Create Stripe Checkout session
createStripeSession(orderData: any) {
  return this.http.post<any>(this.url + '/stripePayment', orderData);
}

verifyPayment(sessionId: string) {
  return this.http.post<any>(this.url + '/verifyPayment', { sessionId });
}
//Coupon Validation
validateCoupon(data: any) {
  return this.http.post<any>(this.url + '/validateCoupon', data);
}

//Manage Coupons
// Coupons (Admin)
createCoupon(data: any): Observable<any> {
  return this.http.post<any>(this.url + '/createCoupon', data);
}

updateCoupon(data: any): Observable<any> {
  return this.http.put<any>(this.url + '/updateCoupon', data);
}

deleteCoupon(data: any): Observable<any> {
  return this.http.delete<any>(this.url + '/deleteCoupon', { body: data });
}

getCoupons(): Observable<any[]> {
  return this.http.get<any[]>(this.url + '/getCoupons');
}


}
