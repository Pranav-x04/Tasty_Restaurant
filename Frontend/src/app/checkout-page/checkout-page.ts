import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cart } from '../services/cart';
import { ApiService } from '../api.services';
import { loadStripe } from '@stripe/stripe-js';
import { Stripe_Pub_Key } from '../config';
import { PaymentDialog } from './payment-dialog/payment-dialog';
import { MatDialog } from '@angular/material/dialog';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-checkout-page',
  standalone: false,
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css',
})
export class CheckoutPage implements OnInit {
  cartItems: any[] = []; //Stores cart items fetched from Cart service.
  total = 0; //Stores total cart price.
  checkoutForm!: FormGroup; //Reactive form for checkout inputs.
  userAddress: any = null; // Holds saved default address from profile if available.
  stripe = loadStripe(Stripe_Pub_Key.STRIPE_PUBLISHABLE_KEY);

  // For Coupon
  couponCode: string = '';
  couponMessage: string | null = null;
  couponValid: boolean = false;
  discountPercent: number = 0;

  //Discounted Price:
  discountedTotal: number | null = null;

  constructor(
    private cartService: Cart,
    private fb: FormBuilder,
    private api: ApiService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.cartService.loadCart(); //Loads cart items

    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items; // Updates the component’s local variable cartItems with the latest cart items from the service.
      this.total = this.cartService.getTotal(); // displays the correct total price.
    });

    this.checkoutForm = this.fb.group({
      payment: ['', Validators.required],
      couponCode: [''],
    });

    this.getUserProfile(); //Fetches address

    const sessionId = new URLSearchParams(window.location.search).get(
      'session_id'
    );

    if (sessionId) {
      this.api.verifyPayment(sessionId).subscribe({
        next: (res: any) => {
          // console.log("🔎 sessionId from URL:", sessionId);
          if (res?.orderId) {
            this.dialog.open(PaymentDialog, {
              panelClass: 'payment-dialog-container',
              width: '80vw',
              maxWidth: '80vw',
              height: '70vh',
              maxHeight: '90vh',
              data: {
                title: 'Payment Successful!',
                message: 'Your order has been placed successfully.',
                orderId: res.orderId,
                isSuccess: true,
              },
            });
            this.cartService.clearCart();
            this.checkoutForm.setValue({ payment: '' });
          } else {
            this.dialog.open(PaymentDialog, {
              panelClass: 'payment-dialog-container',
              width: '70vw',
              maxWidth: '70vw',
              height: '70vh',
              maxHeight: '90vh',
              data: {
                title: 'Payment Failed',
                message:
                  res.reason ||
                  'We couldn’t verify your payment. Please try again.',
                orderId: res.orderId,
                isSuccess: false,
              },
            });
          }
        },
        error: (err) => {
          console.error('❌ verifyPayment error:', err);
          this.dialog.open(PaymentDialog, {
            panelClass: 'payment-dialog-container',
            width: '70vw',
            maxWidth: '70vw',
            height: '70vh',
            maxHeight: '90vh',
            data: {
              title: 'Payment Failed',
              message: err.error?.reason || 'Payment verification failed.',
              isSuccess: false,
            },
          });
        },
      });
    }
  }

  //Cart Actions
  increment(item: any) {
    this.cartService.incrementItem(item);
  }

  decrement(item: any) {
    this.cartService.decrementItem(item);
  }

  remove(item: any) {
    this.cartService.removeFromCart(item);
  }

  //For Address
  getUserProfile() {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.api.getUserById(userId).subscribe((res: any) => {
        if (res && res.streetAddress && res.city && res.pincode) {
          this.userAddress = {
            fname: res.first_name,
            lname: res.last_name,
            email: res.email,
            country_code: res.country_code,
            mobile: res.mobile,
            streetAddress: res.streetAddress,
            landmark: res.landmark,
            city: res.city,
            pincode: res.pincode,
          };
        } else {
          this.userAddress = null;
        }
      });
    }
  }

  // Order Logic
  placeOrder() {
    const formValue = this.checkoutForm.value;
    const userId = localStorage.getItem('userId');

    if (!this.cartItems || this.cartItems.length === 0) {
      alert('⚠️ Your cart is empty! Please add items before placing an order.');
      return;
    }

    if (!this.userAddress) {
      alert('⚠️ Please add a delivery address before placing the order.');
      return;
    }

    const orderData = {
      cartItems: this.cartItems.map((item) => ({
        menu_id: item.menu_id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      paymentMethod: formValue.payment,
      userId: Number(userId),
      address: {
        email: this.userAddress.email,
        streetAddress: this.userAddress.streetAddress,
        landmark: this.userAddress.landmark || '',
        city: this.userAddress.city,
        pincode: this.userAddress.pincode,
        mobile: this.userAddress.mobile.startsWith('+')? this.userAddress.mobile: `${this.userAddress.country_code}${this.userAddress.mobile.startsWith('0') ? this.userAddress.mobile.slice(1) : this.userAddress.mobile }`,
      },
      appliedCouponCode: this.checkoutForm.get('couponCode')?.value?.trim() || null,
      orderPrice: this.discountedTotal || this.total, 
    };

    if (formValue.payment === 'cod') {
      // Cash on Delivery → Place order directly
      this.api.placeOrder(orderData).subscribe({
        next: (res: any) => {
          this.dialog.open(PaymentDialog, {
            panelClass: 'payment-dialog-container',
            width: '70vw',
            maxWidth: '70vw',
            height: '70vh',
            maxHeight: '90vh',
            data: {
              title: 'Payment Successful!',
              message: 'Your order has been placed.',
              orderId: res.orderId,
              isSuccess: true,
            },
          });
          this.cartService.clearCart();
          this.checkoutForm.setValue({ payment: '' }); // Reset payment
        },
        error: (err: any) => {
          console.error('Order Error:', err);
          this.dialog.open(PaymentDialog, {
            panelClass: 'payment-dialog-container',
            width: '70vw',
            maxWidth: '70vw',
            height: '70vh',
            maxHeight: '90vh',
            data: {
              title: 'Order Failed',
              message:
                err.error?.reason ||
                'Something went wrong while placing your order.',
              isSuccess: false,
            },
          });
        },
      });
    } else if (formValue.payment === 'onlinePayment') {
      // Online Payment → Call Stripe session
      this.redirectToStripe(orderData);
    }
  }

  //online payment logic
  async redirectToStripe(orderData: any) {
    try {
      //create a Stripe session and redirect user to checkout.
      const session: any = await this.api
        .createStripeSession(orderData)
        .toPromise(); //Calls backend API to create a Stripe session:
      console.log('🟢 Stripe session created (frontend):', session.id);

      const stripe = await this.stripe; //
      console.log('stripe_res :', stripe);

      if (stripe) {
        const { error } = await stripe.redirectToCheckout({
          sessionId: session.id,
        }); //redirects the user to Stripe checkout page.

        if (error) {
          console.error('❌ Stripe redirect error:', error);
          // Manual error handling
          this.dialog.open(PaymentDialog, {
            panelClass: 'payment-dialog-container',
            width: '70vw',
            maxWidth: '70vw',
            height: '70vh',
            maxHeight: '90vh',
            data: {
              title: 'Payment Failed',
              message: error.message || 'Payment verification failed manually.',
              isSuccess: false,
            },
          });
        }
      }
    } catch (err: any) {
      console.error('Stripe redirect error:', err);

      // If Stripe returns a card error object manually
      const msg = err?.error?.message;
      this.dialog.open(PaymentDialog, {
        panelClass: 'payment-dialog-container',
        width: '70vw',
        maxWidth: '70vw',
        height: '70vh',
        maxHeight: '90vh',
        data: {
          title: 'Payment Failed',
          message: msg,
          isSuccess: false,
        },
      });
    }
  }

  applyCoupon() {
    const code = this.checkoutForm.get('couponCode')?.value?.trim(); // ✅ get from form
    if (!code) {
      this.couponMessage = '⚠️ Please enter a coupon code.';
      this.couponValid = false;
      this.discountedTotal = null;
      return;
    }

    this.api.validateCoupon({ code }).subscribe({
      next: (res: any) => {
        if (res.valid) {
          this.couponValid = true;
          this.discountPercent = res.discount_percent;
          this.couponMessage = `🎉 Coupon applied! You saved ${this.discountPercent}%`;

          const actualTotal = this.cartService.getTotal();
          this.discountedTotal = actualTotal - (actualTotal * this.discountPercent) / 100;

          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 },
          });
          
        } else {
          this.couponValid = false;
          this.couponMessage = res.message || 'Invalid coupon.';
          this.discountedTotal = null;
        }
      },
      error: (err) => {
        this.couponValid = false;
        this.couponMessage = err.error?.message || '❌ Failed to validate coupon.';
        this.discountedTotal = null;
      },
    });
  }
}
