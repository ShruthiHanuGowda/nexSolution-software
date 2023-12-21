import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const DiscussLineSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <path
        d='M11.6667 18.7503L9.33337 15.8337H5.00004C4.53981 15.8337 4.16671 15.4606 4.16671 15.0003V5.91913C4.16671 5.45889 4.53981 5.08579 5.00004 5.08579H18.3334C18.7936 5.08579 19.1667 5.45889 19.1667 5.91913V15.0003C19.1667 15.4606 18.7936 15.8337 18.3334 15.8337H14L11.6667 18.7503ZM13.199 14.167H17.5V6.75246H5.83337V14.167H9.33337H10.1345L11.6667 16.0823L13.199 14.167ZM1.66671 1.66699H15.8334V3.33366H2.50004V12.5003H0.833374V2.50033C0.833374 2.04009 1.20647 1.66699 1.66671 1.66699Z'
        fill={props.fill ?? '#80848B'}
      />
    </SvgTemplete>
  );
};
