import { Component } from '@angular/core';
import { SliderComponent } from '../../components/slider/slider.component';
import { CateogirySectionComponent } from '../../components/cateogiry-section/cateogiry-section.component';
import { ProductSectionComponent } from '../../components/product-section/product-section.component';

@Component({
  imports: [SliderComponent, CateogirySectionComponent, ProductSectionComponent],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
