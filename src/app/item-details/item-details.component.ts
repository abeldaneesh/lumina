import { Component, OnInit, ChangeDetectorRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FakeApi } from '../fake-api';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './item-details.component.html',
  styleUrl: './item-details.component.css'
})
export class ItemDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(FakeApi);
  private cdr = inject(ChangeDetectorRef);

  item = signal<any>(null);
  loading = signal<boolean>(true);
  addingToCart = signal<boolean>(false);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.api.getFakeProductById(id).subscribe({
        next: (res) => {
          this.item.set(res);
          this.loading.set(false);
          this.cdr.detectChanges();
        },
        error: () => {
          this.loading.set(false);
          this.cdr.detectChanges();
        }
      });
    } else {
      this.loading.set(false);
    }
  }

  addToCart() {
    this.addingToCart.set(true);
    setTimeout(() => {
      this.addingToCart.set(false);
    }, 1500);
  }
}
