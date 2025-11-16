import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiService } from '../api.services';
import { Loader } from './loader';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private cartItems = new BehaviorSubject<any[]>([]); //stores the current value (cart items) and notifies subscribers
  cartItems$ = this.cartItems.asObservable();

  constructor(private api: ApiService, private loader: Loader) {}

  private currentUserId(): number | null {
    const raw = localStorage.getItem('userId');
    return raw ? parseInt(raw, 10) : null;
  }

  loadCart() {
    const userId = this.currentUserId();
    if (!userId) return;
    this.api.getCart(userId).subscribe((items) => {
      this.cartItems.next(items || []);
    });
  }

  addToCart(item: any) {
    const userId = this.currentUserId();
    if (!userId) return;

    const updatedCart = [...this.cartItems.getValue()];
    const existing = updatedCart.find(
      (cartItem) => cartItem.menu_id === item.id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      updatedCart.push({ ...item, menu_id: item.id, quantity: 1 });
    }
    this.cartItems.next(updatedCart);

    this.api.addToCart(userId, item.id, 1).subscribe({
      next: () =>  this.loader.hide() , // <- add here after successful API call
      error: () => {this.loadCart();this.loader.hide()}, // fallback on error only
    });
  }

  incrementItem(item: any) {
    const userId = this.currentUserId();
    if (!userId) return;

    const updatedCart = this.cartItems.getValue().map(
      (
        cartItem //map creates an array
      ) =>
        cartItem.menu_id === item.menu_id // ID of the dish the user clicked for increment
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
    );
    this.cartItems.next(updatedCart);

    this.api.incrementItem(userId, item.menu_id).subscribe({
      next:() => this.loader.hide(),//hides the loader
      error: () => {this.loadCart();this.loader.hide()},
    });
  }

  decrementItem(item: any) {
    const userId = this.currentUserId();
    if (!userId) return;

    let updatedCart = this.cartItems.getValue().map((cartItem) =>
        cartItem.menu_id === item.menu_id
          ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem );
    updatedCart = updatedCart.filter((cartItem) => cartItem.quantity > 0);
    this.cartItems.next(updatedCart);

    this.api.decrementItem(userId, item.menu_id).subscribe({
      next: () => this.loader.hide(),
      error: () => {this.loadCart();this.loader.hide()},
    });
  }

  removeFromCart(item: any) {
    const userId = this.currentUserId();
    if (!userId) return;

    const updatedCart = this.cartItems
      .getValue()
      .filter((cartItem) => cartItem.menu_id !== item.menu_id);
    this.cartItems.next(updatedCart);

    this.api.removeCartItem(userId, item.menu_id).subscribe({
      next: () => this.loader.hide(),
      error: () => {this.loadCart();this.loader.hide()},
    });
  }

  clearCart() {
    const userId = this.currentUserId();
    if (!userId) return;
    this.cartItems.next([]);
    this.api.clearCart(userId).subscribe({
      next: ()=> this.loader.hide(),
     error: () => {this.loadCart();this.loader.hide()},
    });
  }

  getTotal(): number {
    return this.cartItems.getValue().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
