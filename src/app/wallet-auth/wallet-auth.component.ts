import { Component } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wallet-auth',
  standalone:true,
  imports:[CommonModule],
  templateUrl: './wallet-auth.component.html',
  styleUrls: ['./wallet-auth.component.css']
})
export class WalletAuthComponent {

  walletBalance = 0;
  cartItems: any[] = [];

  constructor(public cartService: CartService) {}

  ngOnInit() {
    this.updateData();
  }

  updateData() {
    this.walletBalance = this.cartService.getWalletBalance();
    this.cartItems = this.cartService.getCart();
  }

  removeItem(index: number) {
    this.cartService.removeFromCart(index);
    this.updateData();   // Refresh UI
  }

  checkout() {
    this.cartService.checkout();
    this.updateData();   // 🔥 FIXED: Refresh UI after checkout
  }
}
