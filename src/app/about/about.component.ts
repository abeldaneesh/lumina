import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  productsCount = signal(100);
  categoriesCount = signal(20);
  sinceYear = signal(2020);
}
