import { type FC, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material';
import { useAtomValue } from 'jotai';

import { theme as designTheme } from '@flyksoft/design';
import { languageAtom } from '@flyksoft/design/components/layout/TopHeader/partials';
import { mergeObject } from '@flyksoft/helpers/objectHelpers';

import { RtlProvider } from '../RtlProvider/RtlProvider';

import type { ThemeProviderProps } from './types';

export const ThemeProvider: FC<ThemeProviderProps> = ({ children, theme }) => {
  const language = useAtomValue(languageAtom);

  const direction = language === 'ar' ? 'rtl' : 'ltr';
  const finalTheme = theme
    ? mergeObject(designTheme({ direction }), theme)
    : designTheme({ direction });

  useEffect(() => {
    document.body.dir = direction;
  }, [direction]);

  return (
    <RtlProvider direction={direction}>
      <MuiThemeProvider theme={finalTheme}>
        <div dir={direction}>{children}</div>
      </MuiThemeProvider>
    </RtlProvider>
  );
};
