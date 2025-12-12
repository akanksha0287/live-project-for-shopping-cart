import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  walletBalance = 1000;
  cart: any[] = [];

  products = [
    { id: 1, name: 'Shoes', price: 200 },
    { id: 2, name: 'T-shirt', price: 150 },
    { id: 3, name: 'Watch', price: 300 },
    { id: 4, name: 'Bag', price: 250 },
    { id: 5, name: 'Headphones', price: 120 }
  ];

  constructor() { }

  getProducts() {
    return this.products;
  }

  addToCart(product: any) {
    if (this.walletBalance >= product.price) {
      this.cart.push(product);
      this.walletBalance -= product.price;
      alert(product.name + " added to cart!");
    } else {
      alert("Not enough balance!");
    }
  }

  removeFromCart(index: number) {
    const removedItem = this.cart[index];
    this.walletBalance += removedItem.price;   // Add price back to wallet
    this.cart.splice(index, 1);
  }

  checkout() {
  const total = this.cart.reduce((sum, item) => sum + item.price, 0);

  if (total > this.walletBalance) {
    alert("Not enough balance!");
    return;
  }

  this.walletBalance -= total;
  this.cart = [];
  alert("Purchase successful!");
}


  getWalletBalance() {
    return this.walletBalance;
  }

  getCart() {
    return this.cart;
  }
}
