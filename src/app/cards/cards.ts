import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cards',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  @Input() linkUrl?: any[] | string;
  @Input() imageSrc?: string;
  @Input() imageAlt?: string = '';
  @Input() imageFit: 'cover' | 'contain' = 'cover';
  @Input() imagePadding: boolean = false;
  @Input() highlightDetails: boolean = false;
}
