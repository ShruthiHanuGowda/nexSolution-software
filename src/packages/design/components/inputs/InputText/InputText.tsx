import type { ForwardRefRenderFunction } from 'react';
import { forwardRef } from 'react';
import { TextField as MuiTextField } from '@mui/material';

import { Box, WidgetRenderer } from '@flyksoft/design';

import type { InputTextProps } from './types';

const TextFieldComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  InputTextProps
> = (props, ref) => {
  return (
    <MuiTextField
      ref={ref}
      {...props}
      variant={props.variant}
      label={
        props.label ? (
          <WidgetRenderer startWidget={props.label}>
            {props.helperText}{' '}
            {props.lableStart && <Box sx={{ color: 'red' }}>*</Box>}
          </WidgetRenderer>
        ) : null
      }
      helperText={
        props.helperText && (
          <WidgetRenderer startWidget={'!'}>{props.helperText}</WidgetRenderer>
        )
      }
    />
  );
};

export const InputText = forwardRef(TextFieldComponent);
