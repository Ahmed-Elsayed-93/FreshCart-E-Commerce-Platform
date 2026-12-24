import { Component, inject, OnInit, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../auth/services/auth.service';
import { AccountService } from '../../services/account.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-account',
  templateUrl: './account.component.html',
})
export class AccountComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly authService = inject(AuthService);
  private readonly toastrService = inject(ToastrService);
  private readonly accountService = inject(AccountService);

  activeTab = signal<'addresses' | 'settings'>('addresses');
  userName = signal('FreshCart User');
  userEmail = signal('');
  userPhone = signal('');
  userId = signal('');
  showCurrentPassword = signal(false);
  showPassword = signal(false);
  showRePassword = signal(false);
  isAddressFormOpen = signal(false);
  addresses = signal<{ _id: string; name: string; city: string; details: string; phone: string }[]>([]);

  profileForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
  });

  passwordForm = this.fb.group(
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

  addressForm = this.fb.group({
    name: ['', [Validators.required]],
    city: ['', [Validators.required]],
    details: ['', [Validators.required]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
  });

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.activeTab.set(params.get('tab') === 'settings' ? 'settings' : 'addresses');
    });
    this.loadStoredUser();
    this.loadAddresses();
  }

  setTab(tab: 'addresses' | 'settings'): void {
    this.activeTab.set(tab);
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.authService.updateUser(this.profileForm.value).subscribe({
      next: (res) => {
        const user = res.data ?? res.user ?? this.profileForm.value;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(user));
        }
        this.loadStoredUser();
        this.toastrService.success(res.message ?? 'Profile updated successfully');
      },
      error: () => this.toastrService.error('Could not update your profile'),
    });
  }

  changePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.authService.changeUserPassword(this.passwordForm.value).subscribe({
      next: (res) => {
        if (res.token && typeof localStorage !== 'undefined') {
          localStorage.setItem('token', res.token);
        }
        this.passwordForm.reset();
        this.toastrService.success(res.message ?? 'Password changed successfully');
      },
      error: () => this.toastrService.error('Could not change your password'),
    });
  }

  openAddressForm(): void {
    this.isAddressFormOpen.set(true);
  }

  closeAddressForm(): void {
    this.addressForm.reset();
    this.isAddressFormOpen.set(false);
  }

  loadAddresses(): void {
    this.accountService.getAddresses().subscribe({
      next: (res) => this.addresses.set(res.data ?? []),
    });
  }

  addAddress(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    this.accountService.addAddress(this.addressForm.value).subscribe({
      next: (res) => {
        this.addresses.set(res.data ?? this.addresses());
        this.closeAddressForm();
        this.loadAddresses();
        this.toastrService.success(res.message ?? 'Address added successfully');
      },
      error: () => this.toastrService.error('Could not add address'),
    });
  }

  deleteAddress(addressId: string): void {
    this.accountService.removeAddress(addressId).subscribe({
      next: (res) => {
        this.addresses.set(res.data ?? this.addresses().filter((address) => address._id !== addressId));
        this.loadAddresses();
        this.toastrService.success(res.message ?? 'Address removed successfully');
      },
      error: () => this.toastrService.error('Could not remove address'),
    });
  }

  private loadStoredUser(): void {
    if (typeof localStorage === 'undefined') return;

    let user: { _id?: string; id?: string; name?: string; email?: string; phone?: string } = {};
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        user = JSON.parse(storedUser) as typeof user;
      } catch {}
    }

    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1])) as {
          id?: string;
          _id?: string;
          name?: string;
          userName?: string;
          email?: string;
          role?: string;
        };
        user = {
          ...user,
          id: user.id ?? payload.id ?? payload._id,
          name: user.name ?? payload.name ?? payload.userName,
          email: user.email ?? payload.email,
        };
      } catch {}
    }

    this.userName.set(user.name ?? 'FreshCart User');
    this.userEmail.set(user.email ?? '');
    this.userPhone.set(user.phone ?? '');
    this.userId.set(user.id ?? user._id ?? '');
    this.profileForm.patchValue({
      name: user.name ?? '',
      email: user.email ?? '',
      phone: user.phone ?? '',
    });
  }

  private passwordsMatch(control: AbstractControl): ValidationErrors | null {
    return control.get('password')?.value === control.get('rePassword')?.value
      ? null
      : { passwordsMismatch: true };
  }
}
