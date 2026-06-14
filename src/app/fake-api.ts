import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class FakeApi {
  constructor(private http: HttpClient) {}

  getFakeProducts(): Observable<any[]> {
    return this.http.get<any>('https://dummyjson.com/products?limit=100').pipe(
      map(res => res.products)
    );
  }

  getFakeProductById(id: number): Observable<any> {
    return this.http.get<any>(`https://dummyjson.com/products/${id}`);
  }
}
