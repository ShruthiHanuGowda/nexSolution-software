import type { ElementType } from 'react';
import type { Components } from '@mui/material';

const IconComponent: ElementType = () => {
  return <></>;
};

export const MuiSelect: Components['MuiSelect'] = {
  defaultProps: {
    IconComponent,
    MenuProps: {
      disableRestoreFocus: false,
    },
  },
};
