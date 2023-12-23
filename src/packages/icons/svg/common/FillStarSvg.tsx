import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const FillStarSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <svg
        width='23'
        height='22'
        viewBox='0 0 23 22'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M15.4908 3.9193C14.2347 0.221357 8.76529 0.221357 7.50914 3.9193C7.13982 5.00654 6.08058 5.74266 4.88543 5.74266C0.82044 5.74266 -0.869701 10.7182 2.41895 13.0037C3.38585 13.6756 3.79044 14.8667 3.42111 15.9539C2.16496 19.6519 6.5898 22.7269 9.87845 20.4415C10.8454 19.7695 12.1546 19.7695 13.1215 20.4415C16.4102 22.7269 20.835 19.6519 19.5789 15.9539C19.2096 14.8667 19.6141 13.6756 20.581 13.0037C23.8697 10.7182 22.1795 5.74266 18.1146 5.74266C16.9194 5.74266 15.8602 5.00654 15.4908 3.9193Z'
          fill='#5546A0'
        />
      </svg>
    </SvgTemplete>
  );
};
