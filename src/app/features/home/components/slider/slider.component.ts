import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-slider',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css',
})
export class SliderComponent {
  slides = [
    {
      title: 'Fresh Products Delivered to your Door',
      desc: 'Get 20% off your first order',
      image: '/assets/shop.jpg',
    },
    {
      title: 'Organic Fruits & Vegetables',
      desc: 'Best quality directly from the farm',
      image: '/assets/shop2.jpg',
    },
    {
      title: 'Fast & Free Delivery',
      desc: 'On all orders over 500 EGP',
      image: '/assets/shop3.avif',
    },
  ];
}
