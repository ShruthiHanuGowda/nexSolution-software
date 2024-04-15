import { createSlice } from '@reduxjs/toolkit';
import { FormFieldItemsTypes } from 'types/Setting/FormFieldItems';
import type { PayloadAction } from '@reduxjs/toolkit'

const initialState : FormFieldItemsTypes = []

const FormFieldSlice = createSlice({
  name: 'formfield',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<string>) {
      state.push(action.payload);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.filter((item) => item !== action)
    },
  },
});

export const { addItem, removeItem } = FormFieldSlice.actions;

export default FormFieldSlice.reducer;
