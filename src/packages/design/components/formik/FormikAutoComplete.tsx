import React from 'react';
import {
  Autocomplete,
  AutocompleteProps,
  TextField,
  TextFieldProps,
} from '@mui/material';
import { FormikValues, useFormikContext } from 'formik';

// Define the props type for the FormikAutoComplete component
type FormikAutoCompleteProps<T> = Omit<
  AutocompleteProps<T, boolean, boolean, boolean>,
  'value' | 'onChange'
> & {
  name: string;
  label?: string;
  textFieldProps?: Partial<TextFieldProps>;
};

const FormikAutoComplete = <T,>({
  name,
  label,
  textFieldProps,
  ...props
}: FormikAutoCompleteProps<T>) => {
  const { setFieldValue, values } = useFormikContext<FormikValues>();

  const handleChange = (
    _: React.SyntheticEvent,
    newValue: T | NonNullable<string | T> | (string | T)[] | null
  ) => {
    setFieldValue(name, newValue);
  };

  const value = values[name];

  return (
    <Autocomplete
      {...props}
      value={value}
      onChange={handleChange}
      renderInput={(params) => (
        <TextField {...params} {...textFieldProps} label={label || name} />
      )}
    />
  );
};

export default FormikAutoComplete;
