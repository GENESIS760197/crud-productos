import { Component, OnInit } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  standalone: false
})
export class ProductsComponent implements OnInit {

  nombre: string = '';
  precio: number | null = null;
  categoria: string = 'Bebidas';

  categorias: string[] = ['Bebidas', 'Ferreteria', 'Alimentos', 'Electronicos', 'Ropa'];

  products: Product[] = [];
  editingProduct: Product | null = null;
  productToDelete: Product | null = null;

  errors: { nombre?: string; precio?: string } = {};

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.products = this.productService.getAll();
  }

  validate(): boolean {
    this.errors = {};
    if (!this.nombre || this.nombre.trim().length < 3) {
      this.errors.nombre = 'El nombre debe tener al menos 3 caracteres.';
    }
    if (this.precio === null || this.precio <= 0) {
      this.errors.precio = 'El precio debe ser mayor que 0.';
    }
    return Object.keys(this.errors).length === 0;
  }

  save(): void {
    if (!this.validate()) return;

    if (this.editingProduct) {
      const updated: Product = {
        id: this.editingProduct!.id,
        nombre: this.nombre.trim(),
        precio: this.precio!,
        categoria: this.categoria
      };
      this.productService.update(updated);
    } else {
      this.productService.add({
        nombre: this.nombre.trim(),
        precio: this.precio!,
        categoria: this.categoria
      });
    }

    this.resetForm();
    this.loadProducts();
  }

  startEdit(product: Product): void {
    this.editingProduct = product;
    this.nombre = product!.nombre;
    this.precio = product!.precio;
    this.categoria = product!.categoria;
    this.errors = {};
  }

  cancelEdit(): void {
    this.resetForm();
  }

  confirmDelete(product: Product): void {
    this.productToDelete = product;
  }

  acceptDelete(): void {
    if (this.productToDelete) {
      this.productService.delete(this.productToDelete!.id);
      this.productToDelete = null;
      this.loadProducts();
    }
  }

  cancelDelete(): void {
    this.productToDelete = null;
  }

  private resetForm(): void {
    this.nombre = '';
    this.precio = null;
    this.categoria = 'Bebidas';
    this.editingProduct = null;
    this.errors = {};
  }
}