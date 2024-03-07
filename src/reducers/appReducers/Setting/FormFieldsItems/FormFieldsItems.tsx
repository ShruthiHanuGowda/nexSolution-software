import { FormFieldItemsTypes } from "types/Setting/FormFieldItems"
import { FormFieldAction } from "actions/setting/FormFieldItem/FormFieldItem";

export const FormFieldItemReducer = (state : FormFieldItemsTypes, action: FormFieldAction) : FormFieldItemsTypes => {
  switch (action.type) {
    case 'ADD_ITEM':
      return [...state, action.payload];
    default:
      return state;
  }
}