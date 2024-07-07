/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Box,
  InputLabel,
  Select as MuiSelect,
  Typography,
} from '@mui/material';
import type { ForwardRefRenderFunction } from 'react';
import { forwardRef, useEffect, useState } from 'react';

import type { SelectComponentProps } from './types';

interface customSelectComponentProps extends SelectComponentProps {
  totalselect: any;
}
const SelectComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  customSelectComponentProps
> = (props, ref) => {
  const {
    children,
    label,
    placeholder,
    onChange,
    showLabel = true,
    totalselect,
    ...restProps
  } = props;
  const [value, setValue] = useState<any>(props.value);
  useEffect(() => {
    onChange && value && onChange(value);
  }, [value]);

  return (
    <Box position={'relative'}>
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
      {value?.length === 0 && (
        <Typography
          variant='body2'
          color='initial'
          sx={{ position: 'absolute', mt: '10px', ml: '10px' }}
        >
          {placeholder}
        </Typography>
      )}
      <MuiSelect
        {...restProps}
        ref={ref}
        value={value}
        label={value ? '' : label}
        onChange={(event) => setValue(event.target.value)}
        renderValue={(selected) => {
          console.log({ selected }, value, totalselect);
          if (
            selected.length >= totalselect ||
            selected[selected.length - 1] === 'selectAll'
          ) {
            return <>all employee selected</>;
          }
          return (
            <>{selected.length} employee selected</>
            // <Box
            //   sx={{
            //     display: 'flex',
            //     justifyContent: 'start',
            //     gap: 1,
            //     alignItems: 'center',
            //     // background: (theme) => theme.palette.background.paper,
            //     position: 'relative',
            //     zIndex: 2,
            //   }}
            // >
            //   {selected ? (
            //     props.multiple ? (
            //       selected &&
            //       selected.map((item: any) => (
            //         <Chip
            //           label={item}
            //           variant='filled'
            //           sx={{
            //             bgcolor: (theme) => theme.palette.grey['300'],
            //             '& .MuiChip-label ': {
            //               padding: '2px 6px',
            //             },
            //           }}
            //         />
            //       ))
            //     ) : (
            //       <> {selected}</>
            //     )
            //   ) : (
            //     <>{placeholder}</>
            //   )}
            // </Box>
          );
        }}
      >
        {children}
      </MuiSelect>
    </Box>
  );
};

export const Select = forwardRef(SelectComponent);
