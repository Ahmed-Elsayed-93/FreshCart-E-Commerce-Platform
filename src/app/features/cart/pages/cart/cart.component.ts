import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.interface';
import { RouterLink } from '@angular/router';
import { InconComponent } from '../../../../shared/ui/incon/incon.component';

@Component({
  imports: [RouterLink, InconComponent],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);

  cartDetalis = signal<Cart>({} as Cart);

  ngOnInit(): void {
    this.getCartData();
  }

  getCartData(): void {
    this.cartService.GetLoggedusercart().subscribe({
      next: (res) => {
        console.log(res.data);

        this.cartDetalis.set(res.data);
        if (typeof res.numOfCartItems === 'number') {
          this.cartService.cartNumber.set(res.numOfCartItems);
        }
      },
    });
  }

  deleteItem(id: string): void {
    this.cartService.RemovespecificcartItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetalis.set(res.data);
        if (typeof res.numOfCartItems === 'number') {
          this.cartService.cartNumber.set(res.numOfCartItems);
        }
      },
    });
  }

  updateProduct(id: string, count: number): void {
    if (count < 1) return;

    this.cartService.Updatecartproductquantity(id, count).subscribe({
      next: (res) => {
        const oldProducts = this.cartDetalis().products;

        res.data.products = res.data.products.map((newItem: any) => {
          const matchedOld = oldProducts.find(
            (oldItem: any) => oldItem.product._id === newItem.product._id,
          );
          return {
            ...newItem,
            product: {
              ...newItem.product,
              quantity: newItem.product.quantity ?? matchedOld?.product.quantity,
            },
          };
        });

        this.cartDetalis.set(res.data);
        if (typeof res.numOfCartItems === 'number') {
          this.cartService.cartNumber.set(res.numOfCartItems);
        }
      },
    });
  }

  clearCart(): void {
    this.cartService.Clearusercart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetalis.set({} as Cart);
        this.cartService.cartNumber.set(0);
      },
    });
  }
}
