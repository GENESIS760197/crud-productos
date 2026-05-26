import { Injectable } from '@angular/core';
import { Product } from '../product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private nextId = 26;

  private products: Product[] = [
    { id: 1,  nombre: 'Tornillo 3/8',       precio: 10,   categoria: 'Ferreteria' },
    { id: 2,  nombre: 'Pinzas Electricista', precio: 200,  categoria: 'Ferreteria' },
    { id: 5,  nombre: 'Martillo Trupper',    precio: 350,  categoria: 'Ferreteria' },
    { id: 6,  nombre: 'Clavos',             precio: 15,   categoria: 'Ferreteria' },
    { id: 25, nombre: 'Sierra Electrica',   precio: 1200, categoria: 'Ferreteria' },
  ];

  getAll(): Product[] {
    return [...this.products];
  }

  add(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = { id: this.nextId++, ...product };
    this.products.push(newProduct);
    return newProduct;
  }

  update(updated: Product): void {
    const index = this.products.findIndex(p => p.id === updated.id);
    if (index !== -1) {
      this.products[index] = { ...updated };
    }
  }

  delete(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}