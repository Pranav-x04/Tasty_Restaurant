import { RouterModule, Routes } from "@angular/router";
import { Dashboard } from "./dashboard/dashboard";
import { IngredientsComponent } from "./ingredients/ingredients";
import { About } from "./about/about";
import { Menu } from "./menu/menu";
import { NgModule } from "@angular/core";
import { TableReservations } from "./table-reservations/table-reservations";
import { Login } from "./auth/login/login";
import { SignUp } from "./auth/sign-up/sign-up";
import { AdminBlockGuard, AuthGuard,NoAuthGuard } from "./auth/auth-guard";
import { ProfileSettings } from "./profile-settings/profile-settings";
import { CheckoutPage } from "./checkout-page/checkout-page";
import { ManageCoupons } from "./manage-coupons/manage-coupons";




export const routes: Routes = [

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path:'ingredients',component:IngredientsComponent},
  { path:'about',component:About},
  { path:'menu',component:Menu},
  { path: 'ingredients/:id', component: IngredientsComponent },
  { path: 'tableReservations',component: TableReservations,canActivate:[AuthGuard,AdminBlockGuard]},
  { path: 'login', component:Login, canActivate: [NoAuthGuard] },
  { path: 'signup', component:SignUp, canActivate: [NoAuthGuard] },
  { path: 'settings', component: ProfileSettings, canActivate: [AuthGuard] },
  { path: 'checkout', component: CheckoutPage ,canActivate: [AuthGuard,AdminBlockGuard]},
  { path: 'manage-coupons', component: ManageCoupons},
  { path: '**', redirectTo: 'checkout' },

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}