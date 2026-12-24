import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Service()
export class CartService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly toastrService = inject(ToastrService);
  cartNumber = signal<number>(0);

  addProduct(id: string): void {
    if (localStorage.getItem('token')) {
      this.AddProductToCart(id).subscribe({
        next: (res) => {
          console.log(res);
          if (res.status === 'success') {
            this.cartNumber.set(res.numOfCartItems);
            this.toastrService.success(res.message, 'freshCart', {
              closeButton: true,
              progressBar: true,
            });
          }
        },
      });
    } else {
      this.toastrService.error('You are not logged in.please login to get access', 'freshCart', {
        closeButton: true,
        progressBar: true,
      });

      this.router.navigate(['/login']);
    }
  }

  AddProductToCart(productId: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `cart`, {
      productId: productId,
    });
  }

  Updatecartproductquantity(productId: string, count: number): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `cart/${productId}`, {
      count: count,
    });
  }

  GetLoggedusercart(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `cart`);
  }

  RemovespecificcartItem(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `cart/${productId}`);
  }

  Clearusercart(): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `cart`);
  }

  creatCashOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `orders/${cartId}`, data);
  }

  creatCheckout(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseUrl +
        `orders/checkout-session/${cartId}?url=http://localhost:4200/
`,
      data,
    );
  }

  getUserOrders(carId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `orders/user/${carId}`);
  }
}
