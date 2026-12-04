import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ServiceCategory } from '@/types';

type Filter = ServiceCategory | 'all';

interface ServicesState {
  category: Filter;
}

const initialState: ServicesState = {
  category: 'all',
};

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    setServiceCategory: (state, action: PayloadAction<Filter>) => {
      state.category = action.payload;
    },
  },
});

export const { setServiceCategory } = servicesSlice.actions;
export default servicesSlice.reducer;
