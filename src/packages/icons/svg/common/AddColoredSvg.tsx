import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const AddColoredSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <svg
        width='14'
        height='14'
        viewBox='0 0 14 14'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M7.5625 1C7.5625 0.68934 7.31066 0.4375 7 0.4375C6.68934 0.4375 6.4375 0.68934 6.4375 1L6.4375 6.4375H1C0.68934 6.4375 0.4375 6.68934 0.4375 7C0.4375 7.31066 0.68934 7.5625 1 7.5625H6.4375V13C6.4375 13.3107 6.68934 13.5625 7 13.5625C7.31066 13.5625 7.5625 13.3107 7.5625 13V7.5625H13C13.3107 7.5625 13.5625 7.31066 13.5625 7C13.5625 6.68934 13.3107 6.4375 13 6.4375H7.5625L7.5625 1Z'
          fill='#5546A0'
        />
      </svg>
    </SvgTemplete>
  );
};
