import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product';

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {
  products: Product[] = [];
  loading = false;
  error: string | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = null;

    this.productService.list().subscribe({
      next: (data: Product[]) => (this.products = data),
      error: () => (this.error = 'Erro ao carregar produtos.'),
      complete: () => (this.loading = false),
    });
  }

  remove(id?: number): void {
    if (!id) return;
    if (!confirm('Deseja remover este produto?')) return;

    this.productService.delete(id).subscribe({
      next: () => this.load(),
      error: () => alert('Erro ao remover.'),
    });
  }
}
