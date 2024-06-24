import { forwardRef, type ForwardRefRenderFunction } from 'react';
import { LoadingButton } from '@mui/lab';

import { DotLoader } from '@flyksoft/design';

import { ButtonProps } from './types';

const ButtonComponent: ForwardRefRenderFunction<
  HTMLButtonElement,
  ButtonProps
> = ({ children, ...restProps }, ref) => {
  return (
    <LoadingButton
      sx={{ borderRadius: '4px !important' }}
      loadingIndicator={<DotLoader />}
      ref={ref}
      {...restProps}
    >
      {children}
    </LoadingButton>
  );
};

export const Button = forwardRef(ButtonComponent);
