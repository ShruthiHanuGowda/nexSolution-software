import { createTheme } from '@mui/material/styles';

import {
  components,
  darkPalette,
  darkShadow,
  lightPalette,
  lightShadow,
  typography,
} from './partials';

import { ThemeProps } from './types';

const PALETTE_MODE = {
  light: lightPalette,
  dark: darkPalette,
  custom: darkPalette,
} as const;

const SHADOW_MODE = {
  light: lightShadow,
  dark: darkShadow,
  custom: darkShadow,
} as const;

export const theme = ({ mode }: ThemeProps) => {
  return createTheme({
    palette: PALETTE_MODE[mode ?? 'light'],
    components,
    typography,
    shadows: SHADOW_MODE[mode ?? 'light'],
  });
};
