import {
  type Components,
  switchClasses,
  type SwitchProps,
} from '@mui/material';

import { StylePropsType } from '@flyksoft/design/index';
import { rem } from '@flyksoft/helpers/unitHelpers';

export const MuiSwitch: Components['MuiSwitch'] = {
  defaultProps: {
    variant: 'simple',
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<SwitchProps>) => ({
      padding: 8,
      width: 'max-content',
      height: 'max-content',
      [`& .${switchClasses.checked}+.${switchClasses.track}`]: {
        background: `${theme.palette.primary.main}!important`,
      },
      [`& .${switchClasses.switchBase}`]: {
        padding: 8,
      },
      [`& .${switchClasses.disabled}+.${switchClasses.track}`]: {
        opacity: '0.4!important',
      },
      [`& .${switchClasses.track}`]: {
        width: rem(36),
        height: rem(18),
        padding: `${rem(2)}`,
        borderRadius: theme.spacing(2),
        backgroundColor: theme.palette.grey[400],
        opacity: '1!important',
        position: 'relative',
      },
      [`& .${switchClasses.thumb}`]: {
        filter: `drop-shadow(0px 2px 4px rgba(0, 35, 11, 0.20))`,
        background: theme.palette.common.white,
        width: rem(18),
        height: rem(18),
        margin: 2,
        display: 'flex',
        placeItems: 'center',
      },
      [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
        margin: '2px 0px',
      },
    }),
  },
  variants: [
    {
      props: {
        size: 'large',
        variant: 'simple',
      },
      style: {
        [`& .${switchClasses.track}`]: {
          width: rem(44),
          height: rem(22),
          padding: `${rem(2)}`,
        },
        [`& .${switchClasses.thumb}`]: {
          width: rem(22),
          height: rem(22),
          margin: 2,
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 4px',
        },
      },
    },
    {
      props: {
        size: 'small',
        variant: 'simple',
      },
      style: {
        [`& .${switchClasses.track}`]: {
          width: rem(30),
          height: rem(16),
        },
        [`& .${switchClasses.thumb}`]: {
          width: rem(16),
          height: rem(16),
          margin: 2,
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 0px',
        },
      },
    },
    {
      props: {
        size: 'small',
        variant: 'iconed',
      },
      style: {
        [`& .${switchClasses.track}`]: {
          width: rem(32) + '!important',
          height: rem(12) + '!important',
        },
        [` .${switchClasses.thumb}`]: {
          width: rem(12),
          height: rem(12),
          margin: 2,
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 6px !important',
        },
      },
    },
    {
      props: {
        size: 'small',
        variant: 'titled',
      },
      style: {
        [`& .${switchClasses.track}`]: {
          width: rem(44) + '!important',
          height: rem(16) + '!important',
        },
        [` .${switchClasses.thumb}`]: {
          width: rem(12),
          height: rem(12),
          margin: 3,
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '3px 17px!important',
        },
        [`& .${switchClasses.checked}+.${switchClasses.track}`]: {
          '&:before': {
            top: 0.5,
          },
        },
      },
    },
    {
      props: {
        size: 'large',
        variant: 'iconed',
      },
      style: {
        [`& .${switchClasses.track}`]: {
          width: rem(44) + '!important',
          height: rem(22) + '!important',
        },
        [` .${switchClasses.thumb}`]: {
          width: rem(22),
          height: rem(22),
          margin: 2,
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 4px!important',
        },
      },
    },
    {
      props: {
        variant: `titled`,
      },
      style: ({ theme }: StylePropsType<SwitchProps>) => ({
        [`& .${switchClasses.track}`]: {
          width: rem(51),
          height: rem(20),
          padding: `${rem(1)} ${rem(2)}`,
          '&:before': {
            color: theme.palette.common.white,
            opacity: 0,
            position: 'absolute',
            backgroundImage: 'none',
            ...theme.typography.caption,
            content: `'ON'`,
            fontWeight: 400,
            left: 6,
            top: 2,
          },
          '&:after': {
            color: theme.palette.common.white,
            position: 'absolute',
            backgroundImage: 'none',
            ...theme.typography.caption,
            content: `'OFF'`,
            fontWeight: 400,
            right: 6,
            top: 2,
          },
        },
        [`& .${switchClasses.checked}+.${switchClasses.track}`]: {
          '&:after': {
            opacity: 0,
          },
          '&:before': {
            opacity: 1,
          },
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 15px',
        },
      }),
    },
    {
      props: {
        size: 'large',
        variant: 'titled',
      },
      style: {
        [`& .${switchClasses.checked}+.${switchClasses.track}:before`]: {
          top: 5,
        },
        [`& .${switchClasses.checked}+.${switchClasses.track}:after`]: {
          top: 5,
        },
        [`& .${switchClasses.track}`]: {
          width: rem(55) + '!important',
          height: rem(22) + '!important',
          padding: `${rem(2)}!important`,
        },
        [` .${switchClasses.thumb}`]: {
          width: rem(22),
          height: rem(22),
          margin: 2,
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 14px!important',
        },
      },
    },
    {
      props: {
        variant: `iconed`,
      },
      style: {
        [`& .${switchClasses.track}`]: {
          width: rem(40),
          height: rem(18),
          padding: `${rem(2)}`,
          '&:before, &:after': {
            content: '""',
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            width: 12,
            height: 12,
          },
          '&:before': {
            opacity: 0,
            backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M11.3578 1.6875H10.4216C10.2904 1.6875 10.1658 1.74777 10.0855 1.85089L4.56358 8.84598L1.91581 5.49107C1.87576 5.44022 1.82471 5.3991 1.76648 5.3708C1.70826 5.3425 1.64439 5.32776 1.57965 5.32768H0.643492C0.55376 5.32768 0.504207 5.4308 0.559117 5.50045L4.22742 10.1478C4.39885 10.3647 4.72831 10.3647 4.90108 10.1478L11.4422 1.85893C11.4971 1.79063 11.4475 1.6875 11.3578 1.6875Z" fill="white"/></svg>')`,
            backgroundRepeat: 'no-repeat',
            left: 6,
          },
          '&:after': {
            backgroundImage: `url('data:image/svg+xml;utf8,<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.69379 5.9994L10.2094 1.80878C10.2683 1.73913 10.2188 1.63333 10.1277 1.63333H9.05897C8.99602 1.63333 8.93575 1.66146 8.89423 1.70967L5.99468 5.16637L3.09513 1.70967C3.05495 1.66146 2.99468 1.63333 2.93039 1.63333H1.86164C1.77057 1.63333 1.72102 1.73913 1.77995 1.80878L5.29557 5.9994L1.77995 10.19C1.76675 10.2056 1.75828 10.2245 1.75555 10.2447C1.75282 10.2649 1.75594 10.2855 1.76454 10.3039C1.77314 10.3224 1.78686 10.338 1.80407 10.3489C1.82129 10.3598 1.84127 10.3656 1.86164 10.3655H2.93039C2.99334 10.3655 3.05361 10.3373 3.09513 10.2891L5.99468 6.83244L8.89423 10.2891C8.93441 10.3373 8.99468 10.3655 9.05897 10.3655H10.1277C10.2188 10.3655 10.2683 10.2597 10.2094 10.19L6.69379 5.9994Z" fill="white"/></svg>')`,
            right: 6,
          },
        },
        [`& .${switchClasses.checked}+.${switchClasses.track}`]: {
          '&:after': {
            opacity: 0,
          },
          '&:before': {
            opacity: 1,
          },
        },
        [`& .${switchClasses.checked} .${switchClasses.thumb}`]: {
          margin: '2px 4px',
        },
      },
    },
  ],
};
