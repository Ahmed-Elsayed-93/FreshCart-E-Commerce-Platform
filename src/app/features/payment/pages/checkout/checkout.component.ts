import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';
import { Cart } from '../../../cart/models/cart.interface';
import { InconComponent } from '../../../../shared/ui/incon/incon.component'; // عدّل المسار النسبي حسب موقع الملف

@Component({
  imports: [RouterLink, ReactiveFormsModule, InconComponent],
  selector: 'app-checkout',
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  id = input<string>();
  flag = signal('cash');
  cartDetails = signal<Cart>({} as Cart);

  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  checkOutForm = this.fb.group({
    shippingAddress: this.fb.group({
      details: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city: ['', [Validators.required]],
    }),
  });

  ngOnInit(): void {
    this.getCartData();
  }

  getCartData(): void {
    this.cartService.GetLoggedusercart().subscribe({
      next: (res) => {
        this.cartDetails.set(res.data);
      },
    });
  }

  submitForm(): void {
    if (this.checkOutForm.invalid) {
      this.checkOutForm.markAllAsTouched();
      return;
    }

    if (this.flag() === 'cash') {
      this.cartService.creatCashOrder(this.id()!, this.checkOutForm.value).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.router.navigate(['/allorders']);
          }
        },
      });
    } else {
      this.cartService.creatCheckout(this.id()!, this.checkOutForm.value).subscribe({
        next: (res) => {
          window.open(res.session.url, '_self');
        },
      });
    }
  }
}
