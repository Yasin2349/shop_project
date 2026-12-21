import { defineStore } from "pinia";

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [] as CartItem[],
    loaded: false,
  }),
  getters: {
    totalItems: (state) => state.items.reduce((sum, i) => sum + i.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, i) => sum + i.quantity * i.price, 0),
  },
  actions: {
    load() {
      if (this.loaded || !import.meta.client) return;
      const raw = localStorage.getItem("cart");
      if (raw) this.items = JSON.parse(raw);
      this.loaded = true;
    },
    persist() {
      if (import.meta.client) localStorage.setItem("cart", JSON.stringify(this.items));
    },
    add(item: CartItem) {
      this.load();
      const existing = this.items.find((i) => i.productId === item.productId);
      if (existing) existing.quantity += item.quantity;
      else this.items.push(item);
      this.persist();
    },
    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find((i) => i.productId === productId);
      if (!item) return;
      if (quantity <= 0) this.remove(productId);
      else {
        item.quantity = quantity;
        this.persist();
      }
    },
    remove(productId: number) {
      this.items = this.items.filter((i) => i.productId !== productId);
      this.persist();
    },
    clear() {
      this.items = [];
      this.persist();
    },
  },
});
