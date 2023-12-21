import {
  accordionSummaryClasses,
  AccordionSummaryOwnProps,
  Components,
} from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiAccordionSummary: Components['MuiAccordionSummary'] = {
  defaultProps: {},

  styleOverrides: {
    root: ({ theme }: StylePropsType<AccordionSummaryOwnProps>) => ({
      flexDirection: 'row-reverse',
      alignItems: 'center',
      minHeight: theme.spacing(5),
      padding: theme.spacing(1),
      gap: theme.spacing(1),

      [`&.${accordionSummaryClasses.expanded}`]: {
        minHeight: theme.spacing(5),
      },
      [` .${accordionSummaryClasses.content}`]: {
        margin: 0,
        ...theme.typography.body1,
        fontWeight: 600,
        [`&.${accordionSummaryClasses.expanded}`]: {
          margin: 0,
        },
      },
      [`.${accordionSummaryClasses.expandIconWrapper}`]: {
        [`&.${accordionSummaryClasses.expanded}`]: {
          transform: 'rotate(90deg)',
        },
      },
    }),
  },
};
