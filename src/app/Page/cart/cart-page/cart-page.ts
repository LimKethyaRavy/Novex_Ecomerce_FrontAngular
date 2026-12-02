import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { CartItem } from '../../../model/CartItem';
import { Cart } from '../../../services/cart';
import { Router, RouterLink } from '@angular/router';
import { TokhrPipe } from '../../../pipes/tokhr-pipe';
import { CurrencyPipe } from '@angular/common';



@Component({
  selector: 'app-cart-page',
  imports: [RouterLink, TokhrPipe, CurrencyPipe],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {

  cartItems: CartItem[] = [];

  constructor(
    private cartService: Cart,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
    });
  }

  get totalQuantity(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  get subtotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  get shippingFee(): number {
    if (this.cartItems.length === 0) return 0;
    return this.subtotal >= 100 ? 0 : 10;
  }

  get grandTotal(): number {
    return this.subtotal  + this.shippingFee;
  }

  increaseQty(item: CartItem): void {
    this.cartService.updateQuantity(item.product.pro_id, item.quantity + 1);
  }

  decreaseQty(item: CartItem): void {
    if (item.quantity <= 1) {
      this.removeItem(item);
      return;
    }
    this.cartService.updateQuantity(item.product.pro_id, item.quantity - 1);
  }


  removeItem(item: CartItem): void {
    Swal.fire({
      title: 'Remove item?',
      text: `Remove "${item.product.pro_name}" from your cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, remove it'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.removeItem(item.product.pro_id);
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Item removed from cart',
          showConfirmButton: false,
          timer: 1800
        });
      }
    });
  }


  clearCart(): void {
    if (this.cartItems.length === 0) return;

    Swal.fire({
      title: 'Clear your cart?',
      text: 'All items in your shopping cart will be removed.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, clear all'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.clearCart();
        Swal.fire({
          icon: 'success',
          title: 'Cart cleared',
          text: 'Your shopping cart is now empty.',
          timer: 1600,
          showConfirmButton: false
        });
      }
    });
  }

proceedToCheckout(): void {
    if (this.cartItems.length === 0) return;

    Swal.fire({
      title: 'Confirm Order?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Place Order'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.clearCart();
        Swal.fire({
          icon: 'success',
          title: 'Order Placed!',
          text: 'Thank you for shopping with us.',
          confirmButtonColor: '#0d6efd'
        }).then(() => {
          this.router.navigate(['/shop']);
        });
      }
    });
  }




}
