import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const AddSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <svg
        width='33'
        height='33'
        viewBox='0 0 33 33'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M17.5927 6.06837C17.5927 5.52282 17.1504 5.08057 16.6049 5.08057C16.0593 5.08057 15.6171 5.52282 15.6171 6.06837L15.6171 15.6172H6.06831C5.52276 15.6172 5.08051 16.0594 5.08051 16.605C5.08051 17.1505 5.52276 17.5928 6.06831 17.5928H15.6171V27.1415C15.6171 27.6871 16.0593 28.1293 16.6049 28.1293C17.1504 28.1293 17.5927 27.6871 17.5927 27.1415V17.5928H27.1415C27.687 17.5928 28.1293 17.1505 28.1293 16.605C28.1293 16.0594 27.687 15.6172 27.1415 15.6172H17.5927L17.5927 6.06837Z'
          fill='white'
        />
      </svg>
    </SvgTemplete>
  );
};
