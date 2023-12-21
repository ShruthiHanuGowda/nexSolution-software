import { FunctionComponent } from 'react';
import { SvgIconProps } from '@mui/material';

import { SvgTemplete } from '@flyksoft/icons';

export const StoreLineSvg: FunctionComponent<SvgIconProps> = (props) => {
  return (
    <SvgTemplete {...props}>
      <path
        d='M17.4998 10.8333V16.6667C17.4998 17.1269 17.1268 17.5 16.6665 17.5H3.33317C2.87294 17.5 2.49984 17.1269 2.49984 16.6667V10.8333H1.6665V9.16667L2.49984 5H17.4998L18.3332 9.16667V10.8333H17.4998ZM4.1665 10.8333V15.8333H15.8332V10.8333H4.1665ZM3.36618 9.16667H16.6335L16.1335 6.66667H3.86618L3.36618 9.16667ZM4.99984 11.6667H11.6665V14.1667H4.99984V11.6667ZM2.49984 2.5H17.4998V4.16667H2.49984V2.5Z'
        fill={props.fill ?? '#80848B'}
      />
    </SvgTemplete>
  );
};
