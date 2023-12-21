import { forwardRef, type ForwardRefRenderFunction } from 'react';
import { Checkbox as MuiCheckbox, FormControlLabel } from '@mui/material';

import { CheckboxComponentProps } from './types';

const CheckBoxComponent: ForwardRefRenderFunction<
  HTMLButtonElement,
  CheckboxComponentProps
> = (props, ref) => {
  const { label } = props;
  return (
    <FormControlLabel
      label={label}
      control={<MuiCheckbox ref={ref} {...props} />}
    />
  );
};

export const CheckBox = forwardRef(CheckBoxComponent);
