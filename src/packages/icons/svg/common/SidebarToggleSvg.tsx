import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const SidebarToggleSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <svg
        width='28'
        height='18'
        viewBox='0 0 28 18'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M2 2H22'
          stroke='black'
          stroke-width='2.5'
          stroke-linecap='round'
        />
        <path
          d='M9 9L26 9'
          stroke='black'
          stroke-width='2.5'
          stroke-linecap='round'
        />
        <path
          d='M2 16H22'
          stroke='black'
          stroke-width='2.5'
          stroke-linecap='round'
        />
      </svg>
    </SvgTemplete>
  );
};
