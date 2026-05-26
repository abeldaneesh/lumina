import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ProductService, Product } from '../services/product.service';
import { Cards } from '../cards/cards';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Cards],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsComponent {
  productService = inject(ProductService);
  addingToCart = signal<number | null>(null);

  products: Product[] = this.productService.getProducts();

  addToCart(event: Event, productId: number) {
    event.stopPropagation();
    event.preventDefault();
    this.addingToCart.set(productId);
    setTimeout(() => {
      this.addingToCart.set(null);
    }, 1500);
  }
}
