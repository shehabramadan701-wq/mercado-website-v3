import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProjectCategory } from '@/types';

type Filter = ProjectCategory | 'all';

interface PortfolioState {
  category: Filter;
  /** المشروع المفتوح في الـ Modal (null = مقفول) */
  selectedId: string | null;
}

const initialState: PortfolioState = {
  category: 'all',
  selectedId: null,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setProjectCategory: (state, action: PayloadAction<Filter>) => {
      state.category = action.payload;
    },
    openProject: (state, action: PayloadAction<string>) => {
      state.selectedId = action.payload;
    },
    closeProject: (state) => {
      state.selectedId = null;
    },
  },
});

export const { setProjectCategory, openProject, closeProject } = portfolioSlice.actions;
export default portfolioSlice.reducer;
