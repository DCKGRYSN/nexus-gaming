import type { Product } from '../types/product'
import {create} from 'zustand'


interface CartItem extends Product { 
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addToCart: (product:Product) => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    removeFromCart: (id: number) => void;
}

export const useCartStore = create<CartState>((set, get)=> ({
    items:[],
    addToCart: (product) => {
        const existingItem= get().items.find((item) => item.id === product.id)
        if (existingItem) {
            set((state) => ({
                items: state.items.map((item) =>
                  item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                )
              }))
          } else {
            set((state) => ({
                items: [...state.items, { ...product, quantity: 1 }]
              }))
          }
        
      }, 
      increaseQuantity: (id) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }))
      },
      decreaseQuantity: (id) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && item.quantity > 1
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
        }))
      },
      removeFromCart: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id)
        }))
      },

}))