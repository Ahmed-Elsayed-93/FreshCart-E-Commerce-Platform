import { Component, inject, input, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InconComponent } from '../../../../shared/ui/incon/incon.component';
import { CartService } from '../../../cart/services/cart.service';
import { Order } from '../../models/order.interface';

@Component({
  imports: [InconComponent, RouterLink, DatePipe],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  id = input<string>();
  Allorders = signal<Order[]>([]);
  private readonly cartService = inject(CartService);

  ngOnInit(): void {
    this.getAllOrder();
  }

  getAllOrder(): void {
    const token = localStorage.getItem('userToken') || localStorage.getItem('token');
    if (!token) return;

    const decodedToken = JSON.parse(atob(token.split('.')[1]));
    const userId = decodedToken.id;

    this.cartService.getUserOrders(userId).subscribe({
      next: (res) => {
        console.log(res);
        this.Allorders.set(res);
      },
    });
  }
}
