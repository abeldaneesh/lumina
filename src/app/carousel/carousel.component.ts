import { Component, ChangeDetectionStrategy, OnInit, OnDestroy, signal, computed } from '@angular/core';

interface Slide {
  id: number;
  name: string;
  tagline: string;
  image: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CarouselComponent implements OnInit, OnDestroy {
  slides: Slide[] = [
    { id: 0, name: 'LUMINA TECH', tagline: 'Next-gen electronics & gear', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200' },
    { id: 1, name: 'LUMINA COUTURE', tagline: 'Modern fashion & essentials', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200' },
    { id: 2, name: 'LUMINA ESSENCE', tagline: 'Curated fragrances & beauty', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200' },
    { id: 3, name: 'LUMINA LIVING', tagline: 'Elegant home & decor', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200' }
  ];

  currentIndex = signal(0);
  private intervalId: any;

  transformStyle = computed(() => `translateX(-${this.currentIndex() * 100}%)`);

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  startAutoPlay() {
    this.intervalId = setInterval(() => {
      this.next();
    }, 4000);
  }

  stopAutoPlay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  next() {
    this.currentIndex.update(i => (i + 1) % this.slides.length);
  }

  prev() {
    this.currentIndex.update(i => (i - 1 + this.slides.length) % this.slides.length);
  }

  goToSlide(index: number) {
    this.currentIndex.set(index);
  }
}
