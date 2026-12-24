import { Category, Subcategory } from '../../../../core/models/product.interface';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ShopService } from '../../../../core/services/shop.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-categories-details',
  styleUrl: './categories-details.component.css',
  templateUrl: './categories-details.component.html',
})
export class CategoriesDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);

  categoryDetails = signal<Category>({} as Category);
  subCategories = signal<Subcategory[]>([]);

  ngOnInit(): void {
    this.getId();
  }

  getId(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id')!;
      this.getSingleCateogiryData(id);
      this.getSubCategoriesData(id);
    });
  }

  getSingleCateogiryData(id: string): void {
    this.shopService.getSingleCateogiry(id).subscribe({
      next: (res) => {
        this.categoryDetails.set(res.data);
      },
    });
  }

  getSubCategoriesData(id: string): void {
    this.shopService.getSubCategoriesOnCategory(id).subscribe({
      next: (res) => {
        this.subCategories.set(res.data);
      },
    });
  }
}
