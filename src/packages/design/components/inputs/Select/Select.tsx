import type { ForwardRefRenderFunction } from 'react';
import { forwardRef } from 'react';

import { InputText } from '..';

import type { SelectComponentProps } from './types';
const SelectComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  SelectComponentProps
> = (props, ref) => {
  const { placeholder, value, helperText, children, size, ...restProps } =
    props;
  return (
    <InputText
      select
      size={'mediom' && size}
      ref={ref}
      {...restProps}
      value={value}
      placeholder={placeholder}
      helperText={helperText}
    >
      {children}
    </InputText>
  );
};

export const Select = forwardRef(SelectComponent);
