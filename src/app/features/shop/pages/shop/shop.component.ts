import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { ShopService } from '../../../../core/services/shop.service';
import { Product } from '../../../../core/models/product.interface';
import { InconComponent } from '../../../../shared/ui/incon/incon.component';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { PaginationComponent } from '../../../../shared/ui/pagination/pagination.component';

@Component({
  imports: [RouterLink, InconComponent, NgxPaginationModule, PaginationComponent],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);
  private readonly cartService = inject(CartService);
  readonly wishlistService = inject(WishlistService);

  allProducts = signal<Product[]>([]);
  searchTerm = signal('');
  filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.allProducts();

    return this.allProducts().filter((product) => {
      return (
        product.title.toLowerCase().includes(term) ||
        product.category?.name?.toLowerCase().includes(term) ||
        product.brand?.name?.toLowerCase().includes(term)
      );
    });
  });
  stars: number[] = Array.from({ length: 5 }, (_, i) => i + 1);

  subCategoryName = signal<string | null>(null);
  pageSize = signal(0);
  p = signal(1);
  total = signal(0);
  private activeFilter: { type: 'subcategory' | 'category' | 'brand'; id: string } | null = null;

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe((params) => {
      const subId = params.get('subcategory');
      const catId = params.get('category');
      const brandId = params.get('brand');
      const filterName = params.get('name');
      const search = params.get('search')?.trim() ?? '';

      if (search) {
        this.searchTerm.set(search);
        this.subCategoryName.set(null);
        this.activeFilter = null;
        this.shopService.getAllProducts(1, 50).subscribe({
          next: (res) => {
            this.allProducts.set(res.data);
            this.pageSize.set(res.metadata?.limit ?? 50);
            this.p.set(1);
            this.total.set(this.filteredProducts().length);
          },
        });
      } else {
        this.searchTerm.set('');
        if (subId) {
          this.subCategoryName.set(filterName);
          this.activeFilter = { type: 'subcategory', id: subId };
          this.getFilteredProducts(subId, 'subcategory', 1);
        } else if (catId) {
          this.subCategoryName.set(filterName);
          this.activeFilter = { type: 'category', id: catId };
          this.getFilteredProducts(catId, 'category', 1);
        } else if (brandId) {
          this.subCategoryName.set(filterName);
          this.activeFilter = { type: 'brand', id: brandId };
          this.getFilteredProducts(brandId, 'brand', 1);
        } else {
          this.subCategoryName.set(null);
          this.activeFilter = null;
          this.getAllProductsData();
        }
      }
    });
  }

  getAllProductsData(pageNumber: number = 1): void {
    this.shopService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.p.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }

  getFilteredProducts(
    id: string,
    type: 'subcategory' | 'category' | 'brand',
    pageNumber: number = 1,
  ): void {
    const response =
      type === 'subcategory'
        ? this.shopService.getProductsBySubCategory(id, pageNumber)
        : type === 'category'
          ? this.shopService.getProductsByCategory(id, pageNumber)
          : this.shopService.getProductsByBrand(id, pageNumber);

    response.subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
        this.pageSize.set(res.metadata?.limit ?? 12);
        this.p.set(res.metadata?.currentPage ?? pageNumber);
        this.total.set(res.results);
      },
    });
  }

  pageChanged(pageNumber: number): void {
    if (this.searchTerm()) {
      this.shopService.getAllProducts(pageNumber, 50).subscribe({
        next: (res) => {
          this.allProducts.set(res.data);
          this.pageSize.set(res.metadata?.limit ?? 50);
          this.p.set(res.metadata?.currentPage ?? pageNumber);
          this.total.set(this.filteredProducts().length);
        },
      });
    } else if (this.activeFilter) {
      this.getFilteredProducts(this.activeFilter.id, this.activeFilter.type, pageNumber);
    } else {
      this.getAllProductsData(pageNumber);
    }

    document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
  }

  addProduct(id: string): void {
    this.cartService.addProduct(id);
  }

  toggleWishlist(productId: string): void {
    this.wishlistService.toggleWishlist(productId);
  }
}
