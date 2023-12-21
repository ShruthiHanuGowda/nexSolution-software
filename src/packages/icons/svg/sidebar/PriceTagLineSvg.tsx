import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const PriceTagLineSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <path
        d='M10.6108 1.75L2.36117 2.92851L1.18267 11.1781L8.84301 18.8384C9.16842 19.1638 9.696 19.1638 10.0215 18.8384L18.2711 10.5888C18.5965 10.2634 18.5965 9.73575 18.2711 9.41033L10.6108 1.75ZM10.0215 3.51777L16.5033 9.99958L9.43225 17.0707L2.95042 10.5888L3.83426 4.40165L10.0215 3.51777ZM8.25367 8.82108C8.90459 8.17019 8.90459 7.11492 8.25367 6.46404C7.60284 5.81317 6.54759 5.81317 5.89667 6.46404C5.24584 7.11492 5.24584 8.17019 5.89667 8.82108C6.54759 9.47192 7.60284 9.47192 8.25367 8.82108Z'
        fill={props.fill ?? '#80848B'}
      />
    </SvgTemplete>
  );
};
