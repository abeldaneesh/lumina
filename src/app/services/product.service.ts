import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { 
      id: 1, 
      name: 'STRΔKE AERO 1', 
      price: 180, 
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800',
      description: 'The STRΔKE AERO 1 brings the next level of lightweight performance. Designed with ultra-breathable mesh and our responsive energy-return foam.'
    },
    { 
      id: 2, 
      name: 'STRΔKE CHUNK', 
      price: 150, 
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800',
      description: 'A bold, oversized silhouette that makes a statement. The CHUNK features a plush, elevated midsole for all-day comfort.'
    },
    { 
      id: 3, 
      name: 'STRΔKE BOOST', 
      price: 160, 
      image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=800',
      description: 'Unleash your potential with the BOOST. Featuring a dynamic tread pattern for maximum grip and an aerodynamic profile.'
    },
    { 
      id: 4, 
      name: 'STRΔKE DUNK HIGH', 
      price: 200, 
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800',
      description: 'Premium leather meets court-inspired heritage. The DUNK HIGH offers ankle support and timeless style.'
    },
    { 
      id: 5, 
      name: 'STRΔKE VAPOR', 
      price: 190, 
      image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=800',
      description: 'Engineered for speed. The VAPOR features an ultra-thin upper and a carbon-infused soleplate for explosive acceleration.'
    },
    { 
      id: 6, 
      name: 'STRΔKE CASUAL', 
      price: 130, 
      image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=800',
      description: 'Your everyday essential. The CASUAL pairs effortlessly with any outfit while delivering cloud-like comfort.'
    },
    { 
      id: 7, 
      name: 'STRΔKE COURT', 
      price: 175, 
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800',
      description: 'Dominate the floor. The COURT is designed with reinforced lateral support and multi-directional traction.'
    }
  ];

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
