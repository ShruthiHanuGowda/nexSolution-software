import { useEffect } from 'react';
import i18next from 'i18next';
import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

import { Avatar, Box, H5 } from '@flyksoft/design';

export const languageAtom = atomWithStorage('lang', 'en');
export const HeaderLanguage = () => {
  const [language, setLanguage] = useAtom(languageAtom);

  useEffect(() => {
    i18next.changeLanguage(language);
  }, [language]);

  return (
    <>
      <Box
        onClick={() => {
          setLanguage((prev) => {
            const newLang = prev === 'en' ? 'ar' : 'en';
            i18next.changeLanguage(newLang);
            return newLang;
          });
        }}
        sx={{
          display: 'flex',
          gap: 3,
          flexDirection: language === 'en' ? 'row' : 'row-reverse',
          alignItems: 'center',
          cursor: 'pointer',
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          px: 2,
          py: 0.5,
          borderRadius: (theme) => theme.spacing(3.3),
          boxShadow: (theme) => theme.shadows[10],
          backgroundColor: (theme) => theme.palette.grey[100],
        }}
      >
        <Avatar sx={{ width: 35, height: 35 }} />
        <H5 sx={{ fontWeight: '600' }}>{language === 'en' ? 'EN' : 'AR'}</H5>
      </Box>
    </>
  );
};
