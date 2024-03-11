import type {
  SelectProps,
  TextFieldProps as MuiTextFieldProps,
} from '@mui/material';
export interface SelectComponentProps
  extends Omit<MuiTextFieldProps & SelectProps, 'variant'> {
  outline?: boolean;
  helperText?: string;
  error?: MuiTextFieldProps['error'];
  fullWidth?: MuiTextFieldProps['fullWidth'];
  disabled?: MuiTextFieldProps['disabled'];
  success?: boolean;
  chip?: boolean;
  showLabel?: boolean;
}
