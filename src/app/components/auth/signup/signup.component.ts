// src/app/components/auth/signup/signup.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule, NgClass],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent {
  nom: string = '';
  prenom: string = '';
  mail: string = '';
  tel: string = '';
  numcomp: string = '';
  pw: string = '';
  error: string = '';
  success: string = '';
  passwordStrengthLabel: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  checkPasswordStrength(pw: string): string {
    let strength = 0;
    if (pw.length >= 8) strength++;
    if (/[A-Z]/.test(pw)) strength++;
    if (/[a-z]/.test(pw)) strength++;
    if (/[0-9]/.test(pw)) strength++;
    if (/[^A-Za-z0-9]/.test(pw)) strength++;

    switch(strength) {
      case 0: case 1: return 'Very Weak';
      case 2: return 'Weak';
      case 3: return 'Medium';
      case 4: return 'Strong';
      case 5: return 'Very Strong';
      default: return '';
    }
  }

  onSignup() {
    this.error = '';
    this.success = '';

    this.authService.signup({
      nom: this.nom,
      prenom: this.prenom,
      mail: this.mail,
      tel: this.tel,
      numcomp: this.numcomp,
      pw: this.pw
    }).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.success = 'Compte créé avec succès!';
          setTimeout(() => this.router.navigate(['/login']), 2000);
        } else {
          this.error = res.message || 'Échec de l\'inscription';
        }
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Erreur serveur';
      }
    });
  }
}
