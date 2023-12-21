import { type ComponentProps, createElement, type FC } from 'react';

import { SvgIcon, Theme, useTheme } from '@flyksoft/design';

export const IconTemplete: FC<ComponentProps<typeof SvgIcon>> = (props) => {
  const theme = useTheme();
  const svgColor = (
    theme.palette[
      props.fill as keyof Theme['palette']
    ] as Theme['palette']['primary']
  )?.main;
  return createElement(
    SvgIcon,
    props,
    <svg
      xmlns='http://www.w3.org/2000/svg'
      fill={svgColor ?? props.fill ?? 'currentColor'}
    >
      {props.children}
    </svg>
  );
};
