import type { FC } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material';

import { theme as designTheme } from '@flyksoft/design';
import { mergeObject } from '@flyksoft/helpers/objectHelpers';

import type { ThemeProviderProps } from './types';

export const ThemeProvider: FC<ThemeProviderProps> = ({ children, theme }) => {
  const finalTheme = theme
    ? mergeObject(designTheme({}), theme)
    : designTheme({});

  return <MuiThemeProvider theme={finalTheme}>{children}</MuiThemeProvider>;
};
