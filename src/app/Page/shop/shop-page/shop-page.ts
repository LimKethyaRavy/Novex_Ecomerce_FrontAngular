import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../../data/product';
import { ProductModel } from '../../../model/ProductModel';
import { Categories } from '../../../data/category';
import { Cart } from '../../../services/cart';
import { TokhrPipe } from '../../../pipes/tokhr-pipe';


@Component({
  selector: 'app-shop-page',
  imports: [CommonModule, FormsModule, RouterLink, TokhrPipe],
  templateUrl: './shop-page.html',
  styleUrl: './shop-page.css',
})
export class ShopPage {
  private readonly cartService = inject(Cart);

  allProduct: ProductModel[] = Product;

  category = Categories;

  searchQuery = '';
  selectedCategoryId: number | null = null;
  sortBy = 'featured';
  currentPage = 1;
  pageSize = 8;

  get totalItems(): number {
    return this.sortProduct().length;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.totalItems / this.pageSize));
  }

  get paginatedProducts(): ProductModel[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.sortProduct().slice(startIndex, startIndex + this.pageSize);
  }

  get pageNumbers(): number[] {
    
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  private filterProduct(): ProductModel[] {
    const query = this.searchQuery.trim().toLowerCase();

    return this.allProduct.filter(item => {
      const matchesCategory =
        this.selectedCategoryId === null || item.category_id === this.selectedCategoryId;
      const matchesSearch =
        !query ||
        item.pro_name.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.tage?.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }

  private sortProduct(): ProductModel[] {
    const list = [...this.filterProduct()];

    if (this.sortBy === 'price-asc') {
      return list.sort((a, b) => a.price - b.price);
    }

    if (this.sortBy === 'price-desc') {
      return list.sort((a, b) => b.price - a.price);
    }

    if (this.sortBy === 'newest') {
      return list.sort((a, b) => Number(b.tage === 'NEW') - Number(a.tage === 'NEW'));
    }

    if (this.sortBy === 'bestselling') {
      return list.sort(
        (a, b) => Number(b.tage === 'BestSelling') - Number(a.tage === 'BestSelling')
      );
    }

    if (this.sortBy === 'name-asc') {
      return list.sort((a, b) => a.pro_name.localeCompare(b.pro_name));
    }

    return list;
  }

  categoryName(categoryId: number | null): string {
    return this.category.find(category => category.category_id === categoryId)?.category_name ?? '';
  }

  selectCategory(id: number | null): void {
    this.selectedCategoryId = id;
    this.currentPage = 1;
  }

  onSearchChange(): void {
    this.currentPage = 1;
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.currentPage = 1;
  }

  onSortChange(event: Event): void {
    this.sortBy = (event.target as HTMLSelectElement).value;
    this.currentPage = 1;
  }

  onPageSizeChange(event: Event): void {
    this.pageSize = Number((event.target as HTMLSelectElement).value);
    this.currentPage = 1;
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  resetAllFilters(): void {
    this.searchQuery = '';
    this.selectedCategoryId = null;
    this.sortBy = 'featured';
    this.pageSize = 8;
    this.currentPage = 1;
  }

  getCategoryCount(categoryId: number): number {
    return this.allProduct.filter(p => p.category_id === categoryId).length;
  }

  addToCart(product: ProductModel): void {
    this.cartService.addToCart(product);
  }

  onImgError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.src = '/assets/icon/NavIcon.png';
  }
}
