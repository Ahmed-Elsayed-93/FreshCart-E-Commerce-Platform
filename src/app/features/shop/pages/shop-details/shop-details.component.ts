import { Product } from './../../../../core/models/product.interface';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../../../core/services/shop.service';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { InconComponent } from '../../../../shared/ui/incon/incon.component';

@Component({
  imports: [RouterLink, InconComponent],
  selector: 'app-shop-details',
  styleUrl: './shop-details.component.css',
  templateUrl: './shop-details.component.html',
})
export class ShopDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);
  private readonly cartService = inject(CartService);
  readonly wishlistService = inject(WishlistService);

  // get id
  // send api
  // activated route

  Product = signal<Product>({} as Product);
  selectedImage = signal<string>('');

  ngOnInit(): void {
    this.getId();
  }
  getId(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      console.log(params.get('id'));

      this.getProductDetalis(params.get('id')!);
    });
  }

  getProductDetalis(id: string): void {
    this.shopService.getSingleProducts(id).subscribe({
      next: (res) => {
        console.log(res.data);

        this.Product.set(res.data);
        this.selectedImage.set(res.data.imageCover);
      },
    });
  }

  changeIamge(img: string): void {
    this.selectedImage.set(img);
  }

  // داخل الكلاس ShopDetailsComponent:
  count = signal<number>(1);

  totalPrice = computed(() => (this.Product().price || 0) * this.count());

  increment(): void {
    if (this.count() < this.Product().quantity) {
      this.count.update((val) => val + 1);
    }
  }

  decrement(): void {
    if (this.count() > 1) {
      this.count.update((val) => val - 1);
    }
  }

  onQuantityChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = Number(input.value);
    const maxAvailable = this.Product().quantity || 1;

    if (isNaN(value) || value < 1) {
      value = 1;
    } else if (value > maxAvailable) {
      value = maxAvailable;
    }

    this.count.set(value);
    input.value = String(value); // لتحديث الرقم الظاهر في مربع الإدخال فوراً
  }

  addToCart(): void {
    const productId = this.Product()._id;
    if (productId) {
      this.cartService.addProduct(productId);
    }
  }

  toggleWishlist(): void {
    const productId = this.Product()._id;
    if (productId) {
      this.wishlistService.toggleWishlist(productId);
    }
  }
}

/*





private readonly activatedRoute = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);

  
  ngOnInit(): void {
    this.getId();
  }
  getId(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      console.log(params.get('id'));

      this.getProductDetalis(params.get('id')!);
    });
  }

  getProductDetalis(id: string): void {
    this.shopService.getSingleProducts(id).subscribe({
      next: (res) => {
        console.log(res.data);
      },
    });
  }























*/
