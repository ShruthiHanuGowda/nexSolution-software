import { checkboxClasses, CheckboxProps, Components } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';
import {
  CheckboxStateOffSvg,
  CheckboxStateOnSvg,
  CheckboxStateUnSelectSvg,
} from '@flyksoft/icons';

export const MuiCheckbox: Components['MuiCheckbox'] = {
  defaultProps: {
    icon: <CheckboxStateOffSvg />,
    checkedIcon: <CheckboxStateOnSvg />,
    indeterminateIcon: <CheckboxStateUnSelectSvg />,
  },

  styleOverrides: {
    root: ({ theme }: StylePropsType<CheckboxProps>) => ({
      [`&.${checkboxClasses.disabled}`]: {
        '& svg': {
          path: {
            fill: theme.palette.grey[400],
          },
        },
      },
    }),
  },
};
