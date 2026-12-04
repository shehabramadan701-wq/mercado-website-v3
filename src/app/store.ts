import { configureStore } from '@reduxjs/toolkit';
import { landingApi } from '@/api/landingApi';
import uiReducer from '@/features/ui/uiSlice';
import servicesReducer from '@/features/services/servicesSlice';
import portfolioReducer from '@/features/portfolio/portfolioSlice';
import quoteReducer from '@/features/quote/quoteSlice';
import contactReducer from '@/features/contact/contactSlice';

/**
 * الـ Store:
 * - landingApi → الداتا اللي جاية من الـ API (RTK Query)
 * - باقي الـ slices → حالة الواجهة المشتركة بين أكتر من component
 */
export const store = configureStore({
  reducer: {
    ui: uiReducer,
    services: servicesReducer,
    portfolio: portfolioReducer,
    quote: quoteReducer,
    contact: contactReducer,
    [landingApi.reducerPath]: landingApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(landingApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
