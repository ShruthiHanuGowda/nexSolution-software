import { forwardRef, ForwardRefRenderFunction, useId } from 'react';
import { Autocomplete, Box } from '@mui/material';

import { InputText } from '..';

import { styles } from './autoComplete.styles';
import { AutoCompleteType } from './types';
export const MuiAutoComplete: ForwardRefRenderFunction<
  HTMLInputElement,
  AutoCompleteType
> = (props, ref) => {
  const { option, label } = props;
  const customInputDemo = useId();
  return (
    <Box sx={styles.mainBox}>
      <label style={{ fontSize: '0.875rem' }}>{label}</label>
      <Autocomplete
        options={option}
        ref={ref}
        {...props}
        id={customInputDemo}
        renderInput={(params) => (
          <Box sx={styles.inputBox} ref={params.InputProps.ref}>
            <InputText sx={styles.inputText} type='text' {...params} />
          </Box>
        )}
      />
    </Box>
  );
};
export const AutoComplete = forwardRef(MuiAutoComplete);
