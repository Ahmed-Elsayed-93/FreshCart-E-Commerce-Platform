import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class ShopService {
  // logic api ---> Httpclient

  private readonly httpClient = inject(HttpClient);

  getAllProducts(pageNumbar: number = 1, limit: number = 12): Observable<any> {
    return this.httpClient.get(
      environment.baseUrl + `products?page=${pageNumbar}&limit=${limit}`,
    );
  }

  getSingleProducts(productId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products/${productId}`);
  }

  getAllCateogiry(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories`);
  }
  getSingleCateogiry(cateogiryId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories/${cateogiryId}`);
  }

  getSubCategoriesOnCategory(cateogiryId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `categories/${cateogiryId}/subcategories`);
  }

  getProductsBySubCategory(subCategoryId: string, pageNumber: number = 1): Observable<any> {
    return this.httpClient.get(
      environment.baseUrl + `products?subcategory[in]=${subCategoryId}&page=${pageNumber}&limit=12`,
    );
  }
  getProductsByCategory(categoryId: string, pageNumber: number = 1): Observable<any> {
    return this.httpClient.get(
      environment.baseUrl + `products?category[in]=${categoryId}&page=${pageNumber}&limit=12`,
    );
  }
  getAllBrands(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `brands`);
  }
  getSingleBrands(brandId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `brands/${brandId}`);
  }
  getProductsByBrand(brandId: string, pageNumber: number = 1): Observable<any> {
    return this.httpClient.get(
      environment.baseUrl + `products?brand=${brandId}&page=${pageNumber}&limit=12`,
    );
  }
}
