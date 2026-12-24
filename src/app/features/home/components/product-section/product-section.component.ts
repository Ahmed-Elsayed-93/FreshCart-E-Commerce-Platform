import { NgxPaginationModule } from 'ngx-pagination';
import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from '../../../../shared/ui/section-title/section-title.component';
import { ShopService } from '../../../../core/services/shop.service';
import { Product } from '../../../../core/models/product.interface';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { InconComponent } from '../../../../shared/ui/incon/incon.component';
import { PaginationComponent } from '../../../../shared/ui/pagination/pagination.component';

@Component({
  imports: [
    SectionTitleComponent,
    CardComponent,
    InconComponent,
    NgxPaginationModule,
    PaginationComponent,
  ],
  selector: 'app-product-section',
  styleUrl: './product-section.component.css',
  templateUrl: './product-section.component.html',
})
export class ProductSectionComponent implements OnInit {
  private readonly shopService = inject(ShopService);

  pageSize = signal(0);
  p = signal(1);
  total = signal(0);

  allProducts = signal<Product[]>([]);

  ngOnInit(): void {
    this.getAllProductsData();
  }

  getAllProductsData(pageNumbar: number = 1): void {
    this.shopService.getAllProducts(pageNumbar).subscribe({
      next: (res) => {
        this.allProducts.set(res.data);

        this.pageSize.set(res.metadata.limit);
        this.p.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }

  pageChanged(e: number): void {
    this.getAllProductsData(e);
    document.getElementById('homeProductsGrid')?.scrollIntoView({ behavior: 'smooth' });
  }
}
