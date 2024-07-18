import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const TurnOffSvg2: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <svg
        width='20'
        height='20'
        viewBox='0 0 20 20'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M15.0001 3.33332C16.992 4.85608 18.3334 7.2991 18.3334 9.99999C18.3334 14.6024 14.6025 18.3333 10.0001 18.3333C5.39771 18.3333 1.66675 14.6024 1.66675 9.99999C1.66675 7.27376 2.97617 4.85368 5.00008 3.33332M10.0001 1.66666V7.49999'
          stroke='#929292'
          stroke-idth='1.5'
          strokeLinecap='round'
        />
      </svg>
    </SvgTemplete>
  );
};
