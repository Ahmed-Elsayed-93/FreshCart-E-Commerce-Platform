import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class AccountService {
  private readonly httpClient = inject(HttpClient);

  getAddresses(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + 'addresses');
  }

  addAddress(data: any): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'addresses', data);
  }

  removeAddress(addressId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `addresses/${addressId}`);
  }
}
