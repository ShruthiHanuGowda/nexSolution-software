/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ForwardRefRenderFunction } from 'react';
import { forwardRef, useEffect, useState } from 'react';
import { Box, InputLabel, Select as MuiSelect } from '@mui/material';

import type { SelectComponentProps } from './types';
const SelectComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  SelectComponentProps
> = (props, ref) => {
  const {
    children,
    label,
    placeholder,
    onChange,
    showLabel = true,
    ...restProps
  } = props;
  const [value, setValue] = useState<any>(props.value);
  useEffect(() => {
    onChange && value && onChange(value);
  }, [value]);
  return (
    <Box>
      {label && showLabel && (
        <InputLabel
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontSize: '14px',
            mb: 1,
          }}
        >
          {label}
        </InputLabel>
      )}
      <MuiSelect
        {...restProps}
        ref={ref}
        value={value}
        label={value ? '' : label}
        onChange={(event) => setValue(event.target.value)}
        renderValue={(selected) => (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              // background: (theme) => theme.palette.background.paper,
              position: 'relative',
              zIndex: 2,
            }}
          >
            {selected ?? placeholder}
          </Box>
        )}
      >
        {children}
      </MuiSelect>
    </Box>
  );
};

export const Select = forwardRef(SelectComponent);
