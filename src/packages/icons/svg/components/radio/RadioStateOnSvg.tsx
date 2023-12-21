import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const RadioStateOnSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <rect
        x='2'
        y='2'
        width='20'
        height='20'
        rx='10'
        stroke='#9D632B'
        strokeWidth='2'
      />
      <path
        d='M9.375 12C9.375 10.5503 10.5503 9.375 12 9.375C13.4497 9.375 14.625 10.5503 14.625 12C14.625 13.4497 13.4497 14.625 12 14.625C10.5503 14.625 9.375 13.4497 9.375 12Z'
        fill='#9D632B'
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12ZM12 9.375C10.5503 9.375 9.375 10.5503 9.375 12C9.375 13.4497 10.5503 14.625 12 14.625C13.4497 14.625 14.625 13.4497 14.625 12C14.625 10.5503 13.4497 9.375 12 9.375Z'
        fill='#9D632B'
      />
    </SvgTemplete>
  );
};
