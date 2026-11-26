import { createSlice } from '@reduxjs/toolkit';

const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],       // Array of cart items: { name, image, description, cost, quantity }
    totalQuantity: 0 // Total number of items in the cart
  },
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.items.find(item => item.name === action.payload.name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.totalQuantity += 1;
    },
    removeItem: (state, action) => {
      const itemToRemove = state.items.find(item => item.name === action.payload.name);
      if (itemToRemove) {
        state.totalQuantity -= itemToRemove.quantity;
        state.items = state.items.filter(item => item.name !== action.payload.name);
      }
    },
    incrementQuantity: (state, action) => {
      const item = state.items.find(item => item.name === action.payload.name);
      if (item) {
        item.quantity += 1;
        state.totalQuantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find(item => item.name === action.payload.name);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          state.totalQuantity -= 1;
        } else {
          state.totalQuantity -= 1;
          state.items = state.items.filter(i => i.name !== action.payload.name);
        }
      }
    }
  }
});

export const { addItem, removeItem, incrementQuantity, decrementQuantity } = CartSlice.actions;
export default CartSlice.reducer;
