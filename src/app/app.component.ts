import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component'; // adjust path
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,  // <-- make AppComponent standalone
  imports: [NavbarComponent, RouterOutlet] // <-- import the standalone navbar here
})
export class AppComponent {}
