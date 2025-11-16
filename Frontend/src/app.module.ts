import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { Dashboard } from './app/dashboard/dashboard';
import { Navbar } from './app/navbar/navbar';
import { About } from './app/about/about';
import { Menu } from './app/menu/menu';
import { AppRoutingModule, routes } from './app/app-routing.module';
import { IngredientsComponent } from './app/ingredients/ingredients';
import { TableReservations } from './app/table-reservations/table-reservations';
import { confrimDialog } from './app/confrimDialog/confirm-dialog';
import { Login } from './app/auth/login/login';
import { SignUp } from './app/auth/sign-up/sign-up';
import { ProfileSettings } from './app/profile-settings/profile-settings';
import { AddFoodDialog } from './app/food/add-food-dialog/add-food-dialog';
import { CartPage } from './app/cart-page/cart-page';
import { CheckoutPage } from './app/checkout-page/checkout-page';
import { PaymentDialog } from './app/checkout-page/payment-dialog/payment-dialog';
import { ManageCoupons } from './app/manage-coupons/manage-coupons';
import { AuthInterceptor } from './app/auth/auth-interceptor';
import { CouponDialog } from './app/manage-coupons/coupon-dialog/coupon-dialog';



import { MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Reservetable } from './app/dashboard/reservetable/reservetable';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import {HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import {MatTooltipModule} from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { MatDividerModule } from '@angular/material/divider';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatRadioModule} from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { NgHttpLoaderModule } from 'ng-http-loader';
import { MatPaginatorModule } from '@angular/material/paginator';




@NgModule({
  declarations: 
  [ AppComponent,
    Navbar,
    Dashboard,
    IngredientsComponent,
    About,
    Menu,
    Reservetable,
    TableReservations,
    confrimDialog,
    Login,
    SignUp,
    ProfileSettings,
    AddFoodDialog,
    CartPage,
    CheckoutPage,
    PaymentDialog,
    ManageCoupons,
    CouponDialog ],

  providers: [
    { provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }],

  imports: [
    BrowserModule,
    AppRoutingModule,
    MatCardModule,
    MatIconModule,
    FormsModule,
    MatToolbarModule,
    MatMenuModule,
    MatCardModule,
    FlexLayoutModule,
    MatSidenavModule,
    MatDialogModule,
   ReactiveFormsModule,
   MatFormFieldModule,
   MatInputModule,
   MatSelectModule,
   MatDatepickerModule,
   MatNativeDateModule,
   MatProgressBarModule,
   RouterModule,
   MatSnackBarModule,
   MatButtonModule,
   MatTableModule,
   HttpClientModule,
   MatTooltipModule,
   MatDividerModule,
   MatButtonToggleModule,
   MatRadioModule,
   MatSliderModule,
   MatPaginatorModule,
   NgHttpLoaderModule.forRoot(),

  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  
  bootstrap: [AppComponent]
})
export class AppModule { }
