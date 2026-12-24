import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
})
export class ChangePasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly toastrService = inject(ToastrService);

  showCurrentPassword = signal(false);
  showPassword = signal(false);
  showRePassword = signal(false);

  changePasswordForm = this.fb.group(
    {
      currentPassword: ['', [Validators.required]],
      password: [
        '',
        [Validators.required, Validators.minLength(6)],
      ],
      rePassword: ['', [Validators.required]],
    },
    { validators: this.passwordsMatch },
  );

  submit(): void {
    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      return;
    }

    this.authService.changeUserPassword(this.changePasswordForm.value).subscribe({
      next: (res) => {
        if (res.token) localStorage.setItem('token', res.token);
        this.toastrService.success(res.message ?? 'Password changed successfully');
        this.changePasswordForm.reset();
      },
      error: () => this.toastrService.error('Could not change your password'),
    });
  }

  private passwordsMatch(control: AbstractControl): ValidationErrors | null {
    return control.get('password')?.value === control.get('rePassword')?.value
      ? null
      : { passwordsMismatch: true };
  }
}
