import { LoadingButton } from '@mui/lab';
import { forwardRef, type ForwardRefRenderFunction } from 'react';

import { DotLoader } from '@flyksoft/design';

import { Box } from '@mui/system';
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
      <Box
      sx={{
        visibility: restProps.loading ? "hidden" : "visible"
      }}
      >
        {children}
      </Box>
    </LoadingButton>
  );
};

export const Button = forwardRef(ButtonComponent);
