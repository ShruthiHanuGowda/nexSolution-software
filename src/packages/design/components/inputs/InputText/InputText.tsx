import type { ForwardRefRenderFunction } from 'react';
import { forwardRef } from 'react';
import { TextField as MuiTextField } from '@mui/material';

import { WidgetRenderer } from '@flyksoft/design';

import type { InputTextProps } from './types';
const TextFieldComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  InputTextProps
> = (props, ref) => {
  return (
    <MuiTextField
      ref={ref}
      {...props}
      label={
        <WidgetRenderer startWidget={props.label}>
          {props.helperText}
        </WidgetRenderer>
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
