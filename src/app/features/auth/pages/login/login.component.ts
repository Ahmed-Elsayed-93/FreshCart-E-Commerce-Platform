import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { Product } from '../../../../core/models/product.interface';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  showPassword = signal(false);

  loginFrom = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ],
    ],
  });

  submitfrom(): void {
    if (this.loginFrom.valid) {
      //send loginFrom value be

      this.authService.SignIn(this.loginFrom.value).subscribe({
        next: (res) => {
          if (res.message === 'success') {
            localStorage.setItem('token', res.token);
            localStorage.setItem('user', JSON.stringify(res.user));

            this.authService.isLogged.set(true);

            this.cartService.GetLoggedusercart().subscribe({
              next: (cartRes) => {
                this.cartService.cartNumber.set(cartRes.numOfCartItems ?? 0);
              },
            });

            this.wishlistService.getLoggedUserWishlist().subscribe({
              next: (wishlistRes) => {
                this.wishlistService.wishlistIds.set(
                  wishlistRes.data.map((product: Product) => product._id),
                );
              },
            });

            this.router.navigate(['/']);
          }
        },
      });
    } else {
      this.loginFrom.markAllAsTouched();
    }
  }
}

/*


<a class="text-sm text-green-600 hover:underline font-medium">Forgot Password?</a>
*/
