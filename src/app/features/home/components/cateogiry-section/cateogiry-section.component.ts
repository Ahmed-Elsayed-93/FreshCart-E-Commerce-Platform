import { Component, inject, input, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from '../../../../shared/ui/section-title/section-title.component';
import { ShopService } from '../../../../core/services/shop.service';
import { Category } from '../../../../core/models/product.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SectionTitleComponent, RouterLink],
  selector: 'app-cateogiry-section',
  styleUrl: './cateogiry-section.component.css',
  templateUrl: './cateogiry-section.component.html',
})
export class CateogirySectionComponent implements OnInit {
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
