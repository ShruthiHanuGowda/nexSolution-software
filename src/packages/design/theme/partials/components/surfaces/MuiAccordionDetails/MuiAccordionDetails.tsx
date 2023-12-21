import { AccordionDetailsProps, Components } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiAccordionDetails: Components['MuiAccordionDetails'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<AccordionDetailsProps>) => ({
      padding: theme.spacing(0),
    }),
  },
};
