import { Component, inject, signal } from '@angular/core';
import { Category } from '../../../../core/models/product.interface';
import { ShopService } from '../../../../core/services/shop.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-categories',
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {
  private readonly shopService = inject(ShopService);

  allCateogiry = signal<Category[]>([]);

  ngOnInit(): void {
    this.getAllcateogiryData();
  }

  getAllcateogiryData(): void {
    this.shopService.getAllCateogiry().subscribe({
      next: (res) => {
        console.log(res.data);

        this.allCateogiry.set(res.data);
      },
    });
  }
}
