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
  selectedImage = signal<string>('');
  loading = signal<boolean>(true);
  addingToCart = signal<boolean>(false);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.api.getFakeProductById(id).subscribe({
        next: (res) => {
          this.item.set(res);
          if (res && res.images && res.images.length > 0) {
            this.selectedImage.set(res.images[0]);
          } else if (res) {
            this.selectedImage.set(res.thumbnail);
          }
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

  selectImage(img: string) {
    this.selectedImage.set(img);
  }

  addToCart() {
    this.addingToCart.set(true);
    setTimeout(() => {
      this.addingToCart.set(false);
    }, 1500);
  }
}
