import { Component, input, output } from '@angular/core';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-pagination',
  imports: [NgxPaginationModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css',
})
export class PaginationComponent {
  id = input<string>('foo');
  pageSize = input.required<number>();
  p = input.required<number>();
  total = input.required<number>();

  pageChanged = output<number>();

  onPageChange(e: number): void {
    this.pageChanged.emit(e);
  }
}
