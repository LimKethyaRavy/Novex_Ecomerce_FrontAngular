import { Injectable } from '@angular/core';
import { CartItem } from '../model/CartItem';
import { ProductModel } from '../model/ProductModel';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Cart {


  private readonly storageKey = 'electro_cart_items';
  private readonly cartSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  cartItems$ = this.cartSubject.asObservable();

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    this.cartSubject.next(items);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {
      console.log(Error);
      
    }
  }

  getItems(): CartItem[] {
    return this.cartSubject.value;
  }

  addToCart(product: ProductModel, quantity = 1): void {
    if (quantity <= 0) return;

    const current = [...this.getItems()];
    const existingIndex = current.findIndex((i) => i.product.pro_id === product.pro_id);

    if (existingIndex > -1) {
      current[existingIndex] = {
        ...current[existingIndex],
        quantity: current[existingIndex].quantity + quantity
      };
    } else {
      current.push({ product, quantity });
    }

    this.saveToStorage(current);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const updated = this.getItems().map((item) =>
      item.product.pro_id === productId ? { ...item, quantity } : item
    );
    this.saveToStorage(updated);
  }

  removeItem(productId: number): void {
    const updated = this.getItems().filter((item) => item.product.pro_id !== productId);
    this.saveToStorage(updated);
  }

  clearCart(): void {
    this.saveToStorage([]);
  }

  getTotalQuantity(): number {
    return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal(): number {
    return this.getItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }


}
