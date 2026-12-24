import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product.interface';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit {
  readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);

  wishlistProducts = signal<Product[]>([]);

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        this.wishlistProducts.set(res.data);
        this.wishlistService.wishlistIds.set(res.data.map((product: Product) => product._id));
      },
    });
  }

  removeItem(productId: string): void {
    this.wishlistService.removeProductFromWishlist(productId).subscribe({
      next: (res) => {
        this.wishlistService.wishlistIds.set(res.data);
        this.wishlistProducts.update((products) =>
          products.filter((product) => product._id !== productId),
        );
      },
    });
  }

  addToCart(productId: string): void {
    this.cartService.AddProductToCart(productId).subscribe({
      next: (res) => this.cartService.cartNumber.set(res.numOfCartItems),
    });
  }
}
