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
    { id: 0, name: 'STRΔKE IGNITE', tagline: 'Ignite your potential', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200' },
    { id: 1, name: 'STRΔKE ZERO', tagline: 'Weightless performance', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200' },
    { id: 2, name: 'STRΔKE NEON', tagline: 'Stand out from the crowd', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1200' },
    { id: 3, name: 'STRΔKE EARTH', tagline: 'Grounded in reality', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1200' }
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
