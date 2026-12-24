import { Component, inject, input } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../features/wishlist/services/wishlist.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-card',
  styleUrl: './card.component.css',
  templateUrl: './card.component.html',
})
export class CardComponent {
  product = input.required<Product>();

  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  readonly wishlistService = inject(WishlistService);

  addProduct(id: string): void {
    this.cartService.addProduct(id);
  }

  toggleWishlist(productId: string): void {
    this.wishlistService.toggleWishlist(productId);
  }
}

/*












*/
