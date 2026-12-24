import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-forgetpassword',
  styleUrl: './forgetpassword.component.css',
  templateUrl: './forgetpassword.component.html',
})
export class ForgetpasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  step = signal(1);

  email = new FormControl('', [Validators.required, Validators.email]);

  resetCode = new FormControl('', [Validators.required]);

  newPassword = new FormControl('', [
    Validators.required,
    Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
  ]);

  submitEmail(e: Event): void {
    e.preventDefault();

    if (this.email.valid) {
      // send email be , step 2

      const data = {
        email: this.email.value,
      };

      this.authService.forgotPasswords(data).subscribe({
        next: (res) => {
          if (res.statusMsg === 'success') {
            console.log(res);

            this.step.set(2);
          }
        },
      });
    }
  }

  submitCode(e: Event): void {
    e.preventDefault();
    if (this.resetCode.valid) {
      // send code be , step 3

      const data = {
        resetCode: this.resetCode.value,
      };

      this.authService.verifyResetCode(data).subscribe({
        next: (res) => {
          if (res.status === 'Success') {
            console.log(res);

            this.step.set(3);
          }
        },
      });
    }
  }

  submitnewPassword(e: Event): void {
    e.preventDefault();

    if (this.newPassword.valid) {
      // send new password be , navgate home save token , login

      const data = {
        email: this.email.value,
        newPassword: this.newPassword.value,
      };

      this.authService.resetPassword(data).subscribe({
        next: (res) => {
          if (res.token) {
            console.log(res);

            this.router.navigate(['/login']);
          }
        },
      });
    }
  }
}
