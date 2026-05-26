import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CarouselComponent } from '../carousel/carousel.component';
import { Cards } from '../cards/cards';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CarouselComponent, Cards],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
}
