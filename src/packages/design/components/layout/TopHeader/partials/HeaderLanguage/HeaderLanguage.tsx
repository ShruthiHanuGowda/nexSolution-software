import { useEffect } from 'react';
import i18next from 'i18next';
import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

import { Box, H5 } from '@flyksoft/design';

import use from '../../../../../../../../public/america-5381699.svg';
import uae from '../../../../../../../../public/uae-5342435_640.png';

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
        {/* <Avatar sx={{ width: 35, height: 35 }} /> */}
        {language === 'en' ? (
          <img src={use} alt='usa' style={{ width: 35, height: 35 }} />
        ) : (
          <img src={uae} alt='uae' style={{ width: 35, height: 35 }} />
        )}
        <H5 sx={{ fontWeight: '600' }}>{language === 'en' ? 'EN' : 'AR'}</H5>
      </Box>
    </>
  );
};
