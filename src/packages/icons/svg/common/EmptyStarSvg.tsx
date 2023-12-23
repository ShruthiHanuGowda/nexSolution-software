import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const EmptyStarSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <svg
        width='23'
        height='23'
        viewBox='0 0 23 23'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M8.5144 4.22565C9.53276 1.09145 13.9668 1.09145 14.9852 4.22565C15.4406 5.6273 16.7468 6.57629 18.2206 6.57629C21.516 6.57629 22.8862 10.7933 20.2201 12.7304C19.0278 13.5966 18.5289 15.1321 18.9843 16.5338C20.0027 19.668 16.4155 22.2742 13.7494 20.3372C12.557 19.4709 10.9425 19.4709 9.7502 20.3372C7.0841 22.2742 3.49688 19.668 4.51524 16.5338C4.97067 15.1321 4.47175 13.5966 3.27943 12.7304C0.613329 10.7933 1.98353 6.57629 5.27901 6.57629C6.7528 6.57629 8.05897 5.6273 8.5144 4.22565Z'
          stroke='#5546A0'
          stroke-width='1.5'
        />
      </svg>
    </SvgTemplete>
  );
};
