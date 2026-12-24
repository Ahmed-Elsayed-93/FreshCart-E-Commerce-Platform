import { Category } from '../../../../core/models/product.interface';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../../../core/services/shop.service';
import { InconComponent } from '../../../../shared/ui/incon/incon.component';

@Component({
  imports: [RouterLink, InconComponent],
  selector: 'app-brands',
  styleUrl: './brands.component.css',
  templateUrl: './brands.component.html',
})
export class BrandsComponent implements OnInit {
  private readonly shopService = inject(ShopService);

  allBrands = signal<Category[]>([]);

  ngOnInit(): void {
    this.getBrandsData();
  }

  getBrandsData(): void {
    this.shopService.getAllBrands().subscribe({
      next: (res) => {
        this.allBrands.set(res.data);
      },
    });
  }
}
