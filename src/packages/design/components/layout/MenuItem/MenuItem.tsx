import { FunctionComponent } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import {
  ButtonBase,
  MenuItemProps,
  MenuItemStyles,
  Typography,
} from '@flyksoft/design';

export const MenuItem: FunctionComponent<MenuItemProps> = (props) => {
  const location = useLocation();
  return (
    <ButtonBase
      sx={{
        ...MenuItemStyles({ square: !!props.square }),
      }}
    >
      <NavLink
        className={({ isActive }) =>
          isActive && location.pathname === props.href ? 'active-link' : ''
        }
        to={props.href ?? '#'}
      >
        <svg
          className='shape'
          xmlns='http://www.w3.org/2000/svg'
          width='88'
          height='48'
          viewBox='0 0 88 48'
          fill='none'
        >
          <g
            style={{ mixBlendMode: 'lighten' }}
            opacity='0.2'
            filter='url(#filter0_f_688_42418)'
          >
            <path
              d='M-5.54835 42.79C-33.4483 40.1058 -68.4037 53.6927 -73.0671 49.3744C-80.3001 42.6767 -61.9767 -19.2003 -60.0483 -20.71C-58.12 -22.2198 -15.8849 -39.0468 -10.5483 -42.71C-5.21174 -46.3731 54.1807 -9.88655 57.4517 -5.20996C60.7226 -0.533361 29.6951 5.17554 27.9517 14.79C26.2082 24.4046 20.731 45.3183 -5.54835 42.79Z'
              fill='#EDC179'
            />
          </g>
          <defs>
            <filter
              id='filter0_f_688_42418'
              x='-104.749'
              y='-72.9678'
              width='192.441'
              height='153.197'
              filterUnits='userSpaceOnUse'
              colorInterpolationFilters='sRGB'
            >
              <feFlood floodOpacity='0' result='BackgroundImageFix' />
              <feBlend
                mode='normal'
                in='SourceGraphic'
                in2='BackgroundImageFix'
                result='shape'
              />
              <feGaussianBlur
                stdDeviation='15'
                result='effect1_foregroundBlur_688_42418'
              />
            </filter>
          </defs>
        </svg>
        {props.icon}
        <Typography variant={!props.square ? 'caption' : 'body1'}>
          {props.title}
        </Typography>
      </NavLink>
    </ButtonBase>
  );
};
