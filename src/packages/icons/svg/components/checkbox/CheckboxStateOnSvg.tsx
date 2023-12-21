import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const CheckboxStateOnSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M6 2C3.79086 2 2 3.79086 2 6V18C2 20.2091 3.79086 22 6 22H18C20.2091 22 22 20.2091 22 18V6C22 3.79086 20.2091 2 18 2H6ZM17.7134 8.70071C18.1004 8.30668 18.0947 7.67354 17.7007 7.28655C17.3067 6.89956 16.6735 6.90527 16.2866 7.29929L10.125 13.5729L7.71345 11.1175C7.32646 10.7234 6.69332 10.7177 6.29929 11.1047C5.90527 11.4917 5.89956 12.1249 6.28655 12.5189L9.41155 15.7007C9.59958 15.8922 9.85666 16 10.125 16C10.3933 16 10.6504 15.8922 10.8384 15.7007L17.7134 8.70071Z'
        fill={props.fill ?? '#9D632B'}
      />
    </SvgTemplete>
  );
};
