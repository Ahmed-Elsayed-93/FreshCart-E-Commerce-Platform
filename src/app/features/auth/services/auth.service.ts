import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { CartService } from '../../cart/services/cart.service';
import { WishlistService } from '../../wishlist/services/wishlist.service';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);

  isLogged = signal(false);

  signOut(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    this.isLogged.set(false);
    this.cartService.cartNumber.set(0);
    this.router.navigate(['/login']);
  }

  Signup(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'auth/signup', data);
  }

  SignIn(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'auth/signin', data);
  }

  forgotPasswords(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/forgotPasswords`, data);
  }
  verifyResetCode(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/verifyResetCode`, data);
  }

  resetPassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `auth/resetPassword`, data);
  }

  changeUserPassword(data: any): Observable<any> {
    return this.httpClient.put(environment.baseUrl + 'users/changeMyPassword', data);
  }

  updateUser(data: any): Observable<any> {
    return this.httpClient.put(environment.baseUrl + 'users/updateMe/', data);
  }
}
