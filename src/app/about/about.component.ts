import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  modelsCount = signal(200);
  countriesCount = signal(50);
  yearsCount = signal(1994);
}
