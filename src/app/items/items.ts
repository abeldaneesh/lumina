import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FakeApi } from '../fake-api';
import { Cards } from '../cards/cards';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [Cards],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items implements OnInit {
  data: any[] = [];
  
  constructor(private api: FakeApi,private cdr:ChangeDetectorRef) {}
  
  ngOnInit() {
    this.api.getFakeProducts().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}
