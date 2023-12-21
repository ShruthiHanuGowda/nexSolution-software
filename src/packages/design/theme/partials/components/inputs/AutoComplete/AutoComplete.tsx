import { AutocompleteProps, Components } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiAutocomplete: Components['MuiAutocomplete'] = {
  styleOverrides: {
    root: ({
      theme,
    }: StylePropsType<
      AutocompleteProps<unknown, boolean, boolean, boolean>
    >) => ({
      width: '100%',
      height: theme.spacing(5.125),
      '& div': {
        height: '100%',
        input: {
          width: '100%',
          height: theme.spacing(1),
        },
      },
    }),
  },
};
