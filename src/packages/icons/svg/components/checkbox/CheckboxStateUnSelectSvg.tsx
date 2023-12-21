import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const CheckboxStateUnSelectSvg: FunctionComponent<SvgIconProps> = (
  props
) => {
  return (
    <SvgTemplete {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4ZM6 2C3.79086 2 2 3.79086 2 6V18C2 20.2091 3.79086 22 6 22H18C20.2091 22 22 20.2091 22 18V6C22 3.79086 20.2091 2 18 2H6Z'
        fill={props.fill ?? '#9D632B'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M5.75 12C5.75003 11.4477 6.19776 11 6.75005 11L17.25 11.0005C17.8023 11.0005 18.25 11.4483 18.25 12.0006C18.25 12.5528 17.8022 13.0005 17.25 13.0005L6.74995 13C6.19767 13 5.74997 12.5522 5.75 12Z'
        fill={props.fill ?? '#9D632B'}
      />
    </SvgTemplete>
  );
};
