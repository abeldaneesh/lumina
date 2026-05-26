import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product = signal<Product | null>(null);
  selectedSize = signal<number | null>(null);
  addingToCart = signal<boolean>(false);

  sizes = [7, 8, 9, 10, 11, 12, 13];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      const foundProduct = this.productService.getProductById(id);
      if (foundProduct) {
        this.product.set(foundProduct);
      }
    }
  }

  selectSize(size: number) {
    this.selectedSize.set(size);
  }

  addToCart() {
    if (!this.selectedSize()) return;
    
    this.addingToCart.set(true);
    setTimeout(() => {
      this.addingToCart.set(false);
    }, 1500);
  }
}
