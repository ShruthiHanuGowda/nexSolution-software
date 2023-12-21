import { forwardRef, type ForwardRefRenderFunction } from 'react';
import { FormControlLabel, Radio as MuiRadio } from '@mui/material';

import { RadioComponentProps } from './types';

const RadioComponent: ForwardRefRenderFunction<
  HTMLButtonElement,
  RadioComponentProps
> = (props, ref) => {
  const { label } = props;
  return (
    <FormControlLabel
      label={label}
      control={<MuiRadio ref={ref} {...props} />}
    />
  );
};

export const Radio = forwardRef(RadioComponent);
