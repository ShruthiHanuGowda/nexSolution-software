import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useRecoilState } from 'recoil';

import { Body2, Box, Subtitle2 } from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { HeaderLanguage, HeaderNotification, HeaderSearch } from './partials';

export const TopHeader = () => {
  const [headerTitle, setHeaderTitle] = useRecoilState(headerTitleAtom);
  const location = useLocation();
  const HEADER_TITLE = Object.values(ROUTES).find(
    (route) => route.main.href === location.pathname
  )?.main.title;

  useEffect(() => {
    HEADER_TITLE &&
      setHeaderTitle({
        title: HEADER_TITLE!,
        subTitle: '',
        describe: '',
      });
  }, [location]);

  return (
    <>
      <Box
        sx={{
          background: (theme) => theme.palette.background.default,
          display: 'flex',
          pl: 5,
          pr: 4,
          py: 2.5,
          alignItems: 'center',
          justifyContent: 'space-between',
          borderRadius: { lg: '45px 0 0 0', xs: 0 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 1,
            }}
          >
            <Subtitle2 sx={{ fontWeight: '700', pl: 7 }}>
              {headerTitle.title}
            </Subtitle2>
            {headerTitle.subTitle && (
              <Body2 sx={{ fontWeight: '500' }}>{headerTitle.subTitle}</Body2>
            )}
            {headerTitle.describe && (
              <Body2 sx={{ fontWeight: '500' }}>{headerTitle.describe}</Body2>
            )}
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Body2 sx={{ fontWeight: '500' }}>Tuesday,</Body2>
            <Body2 sx={{ fontWeight: '300' }}>7 November 2023</Body2>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: 1.3,
          }}
        >
          <HeaderSearch />

          <HeaderLanguage />

          <HeaderNotification />
        </Box>
      </Box>
    </>
  );
};
