import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ContactForm } from '@/types';

/**
 * بيانات فورم التواصل في Redux،
 * علشان أي سكشن (حاسبة الأسعار / الأعمال) يقدر يملاها ويودّي العميل على الفورم.
 */
interface ContactState {
  form: ContactForm;
}

const emptyForm: ContactForm = { name: '', phone: '', email: '', service: '', message: '' };

const initialState: ContactState = {
  form: emptyForm,
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateField: (state, action: PayloadAction<{ field: keyof ContactForm; value: string }>) => {
      state.form[action.payload.field] = action.payload.value;
    },
    prefillContact: (state, action: PayloadAction<Partial<ContactForm>>) => {
      state.form = { ...state.form, ...action.payload };
    },
    resetContact: (state) => {
      state.form = emptyForm;
    },
  },
});

export const { updateField, prefillContact, resetContact } = contactSlice.actions;
export default contactSlice.reducer;
