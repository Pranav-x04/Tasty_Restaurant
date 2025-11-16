import { Component } from '@angular/core';
import { Cart } from '../services/cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-page',
  standalone: false,
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  cartItems: any[] = [];
  total = 0;
  isCartOpen = false;

  constructor(private cartService: Cart,private router:Router) {
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }
  ngOnInit() {
  this.cartService.loadCart();  //Always fetch from DB on load
  }

  openCart() {
    this.isCartOpen = true;
  }

  closeCart() {
    this.isCartOpen = false;
  }

 increment(item: any) {
  this.cartService.incrementItem(item);
}

decrement(item: any) {
  this.cartService.decrementItem(item);
}

remove(item: any) {
  this.cartService.removeFromCart(item);
}
  clear() {
    this.cartService.clearCart();
  }
  checkout() {
    this.router.navigate(['/checkout']);
  }
}
