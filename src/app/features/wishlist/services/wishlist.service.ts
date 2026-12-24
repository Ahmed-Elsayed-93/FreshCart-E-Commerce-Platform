import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class WishlistService {
  private readonly httpClient = inject(HttpClient);

  wishlistIds = signal<string[]>([]);
  wishlistCount = computed(() => this.wishlistIds().length);

  addProductToWishlist(productId: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'wishlist', {
      productId,
    });
  }

  removeProductFromWishlist(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `wishlist/${productId}`);
  }

  getLoggedUserWishlist(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + 'wishlist');
  }

  toggleWishlist(productId: string): void {
    if (this.wishlistIds().includes(productId)) {
      this.removeProductFromWishlist(productId).subscribe({
        next: (res) => this.wishlistIds.set(res.data),
      });
    } else {
      this.addProductToWishlist(productId).subscribe({
        next: (res) => this.wishlistIds.set(res.data),
      });
    }
  }
}
