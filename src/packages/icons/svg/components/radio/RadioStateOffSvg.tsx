import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const RadioStateOffSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props} fill='none'>
      <rect
        x='2'
        y='2'
        width='20'
        height='20'
        rx='10'
        stroke={props.fill ?? '#AFB3B8'}
        strokeWidth='2'
      />
    </SvgTemplete>
  );
};
