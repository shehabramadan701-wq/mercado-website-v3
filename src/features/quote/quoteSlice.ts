import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PrintProduct } from '@/types';

interface QuoteState {
  productId: string | null;
  quantity: number;
  /** الإضافات المختارة (ids) */
  options: string[];
}

const initialState: QuoteState = {
  productId: null,
  quantity: 0,
  options: [],
};

const quoteSlice = createSlice({
  name: 'quote',
  initialState,
  reducers: {
    selectProduct: (state, action: PayloadAction<PrintProduct>) => {
      state.productId = action.payload.id;
      state.quantity = action.payload.defaultQty;
    },
    setQuantity: (state, action: PayloadAction<number>) => {
      state.quantity = action.payload;
    },
    toggleOption: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.options = state.options.includes(id)
        ? state.options.filter((option) => option !== id)
        : [...state.options, id];
    },
  },
});

export const { selectProduct, setQuantity, toggleOption } = quoteSlice.actions;
export default quoteSlice.reducer;
