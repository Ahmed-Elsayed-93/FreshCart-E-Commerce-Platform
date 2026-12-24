import { FlowbiteService } from './../../core/services/flowbite.service';

import { Component, computed, ElementRef, HostListener, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { filter } from 'rxjs';
import { AuthService } from '../../features/auth/services/auth.service';
import { WishlistService } from '../../features/wishlist/services/wishlist.service';
import { CartService } from '../../features/cart/services/cart.service';
import { Product } from '../../core/models/product.interface';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  constructor(private FlowbiteService: FlowbiteService) {}

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly elementRef = inject(ElementRef);
  readonly wishlistService = inject(WishlistService);
  readonly cartService = inject(CartService);

  isLogged = computed(() => this.authService.isLogged());
  isUserMenuOpen = signal(false);
  userName = signal('FreshCart User');
  userEmail = signal('');
  searchTerm = signal('');

  ngOnInit(): void {
    this.loadUserData();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.isUserMenuOpen.set(false));

    if (this.hasValidToken()) {
      this.wishlistService.getLoggedUserWishlist().subscribe({
        next: (res) => {
          this.wishlistService.wishlistIds.set(
            res.data.map((product: Product) => product._id),
          );
        },
      });
      this.cartService.GetLoggedusercart().subscribe({
        next: (res: unknown) => {
          if (
            typeof res === 'object' &&
            res !== null &&
            'numOfCartItems' in res &&
            typeof res.numOfCartItems === 'number'
          ) {
            this.cartService.cartNumber.set(res.numOfCartItems);
          }
        },
      });
    }

    this.FlowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

  signOut(): void {
    this.isUserMenuOpen.set(false);
    this.cartService.cartNumber.set(0);
    this.authService.signOut();
  }

  private hasValidToken(): boolean {
    if (typeof localStorage === 'undefined') return false;

    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const parts = token.split('.');
      if (parts.length < 2) return false;

      const payload = JSON.parse(atob(parts[1])) as { exp?: number };
      if (payload.exp && payload.exp * 1000 <= Date.now()) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.cartService.cartNumber.set(0);
        this.authService.isLogged.set(false);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen.update((isOpen) => !isOpen);
  }

  closeUserMenu(): void {
    this.isUserMenuOpen.set(false);
  }

  submitSearch(): void {
    const term = this.searchTerm().trim();
    void this.router.navigate(['/shop'], {
      queryParams: { search: term || null },
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (
      this.isUserMenuOpen() &&
      !this.elementRef.nativeElement.contains(event.target as Node)
    ) {
      this.isUserMenuOpen.set(false);
    }
  }

  private loadUserData(): void {
    if (typeof localStorage === 'undefined') return;

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser) as { name?: string; email?: string };
        if (user.name) this.userName.set(user.name);
        if (user.email) this.userEmail.set(user.email);
      } catch {}
    }

    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1])) as {
          name?: string;
          userName?: string;
          email?: string;
        };
        if (payload.name || payload.userName) {
          this.userName.set(payload.name ?? payload.userName ?? 'FreshCart User');
        }
        if (payload.email) this.userEmail.set(payload.email);
      } catch {}
    }
  }
}
