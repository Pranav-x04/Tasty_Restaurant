import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Loader } from './services/loader';
@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
lottieConfig: any;
   constructor(private router: Router,public loader:Loader) {}
}