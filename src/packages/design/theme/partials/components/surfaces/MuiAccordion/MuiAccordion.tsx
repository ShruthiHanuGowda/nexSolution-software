import { AccordionSummaryOwnProps, Components } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiAccordion: Components['MuiAccordion'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<AccordionSummaryOwnProps>) => ({
      backgroundColor: theme.palette.common.white,
      border: `1px solid ${theme.palette.grey[200]}`,
      borderRadius: theme.spacing(1),
      margin: `0!important`,
      '&:before': {
        display: 'none',
      },
    }),
  },
};
