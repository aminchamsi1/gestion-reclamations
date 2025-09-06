// src/app/components/auth/login/login.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  mail: string = '';
  pw: string = '';
  error: string = '';
  showErrorPopup: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.error = '';
    this.authService.login(this.mail, this.pw).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.error = res.message || 'Login failed';
          this.showErrorPopup = true; // show popup instead of alert
        }
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Server error';
        this.showErrorPopup = true; // show popup
      }
    });
  }

  closePopup() {
    this.showErrorPopup = false;
  }
}
