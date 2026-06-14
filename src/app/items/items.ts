import { ChangeDetectorRef, Component, OnInit, signal, computed } from '@angular/core';
import { FakeApi } from '../fake-api';
import { Cards } from '../cards/cards';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [Cards, CommonModule],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items implements OnInit {
  allProducts = signal<any[]>([]);
  searchQuery = signal<string>('');
  selectedCategory = signal<string>('all');
  isLoading = signal<boolean>(true);
  
  categories = computed(() => {
    const products = this.allProducts();
    const cats = products.map(p => p.category);
    return ['all', ...Array.from(new Set(cats))];
  });
  
  filteredProducts = computed(() => {
    let products = this.allProducts();
    const query = this.searchQuery().toLowerCase().trim();
    const category = this.selectedCategory();
    
    if (category !== 'all') {
      products = products.filter(p => p.category === category);
    }
    
    if (query) {
      products = products.filter(p => 
        p.title.toLowerCase().includes(query) || 
        (p.brand && p.brand.toLowerCase().includes(query)) ||
        p.description.toLowerCase().includes(query)
      );
    }
    
    return products;
  });

  constructor(private api: FakeApi, private cdr: ChangeDetectorRef) {}
  
  ngOnInit() {
    this.api.getFakeProducts().subscribe({
      next: (res: any) => {
        this.allProducts.set(res);
        this.isLoading.set(false);
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading.set(false);
        this.cdr.detectChanges();
      }
    });
  }
  
  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }
  
  onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }
}
