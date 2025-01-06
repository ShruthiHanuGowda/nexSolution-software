import { styled } from '@mui/material';
import { useAtom } from 'jotai';
import moment from 'moment';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

import { Body2, Box, Subtitle2 } from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import {
  HeaderAvatar,
  HeaderLanguage,
  HeaderNotification,
  HeaderSearch,
} from './partials';

export const TopHeader = () => {
  const { t } = useTranslation();
  const [headerTitle, setHeaderTitle] = useAtom(headerTitleAtom);
  const location = useLocation();
  const pathWithoutId = location.pathname.replace(
    /\/[0-9a-fA-F]{24}(\/|$)/g,
    '$1'
  );
  const currentDate = moment();
  const CurrentItem = Object.values(ROUTES).find(
    (route) => route.main.href.replace('/:id', '') === pathWithoutId
  );

  useEffect(() => {
    CurrentItem &&
      setHeaderTitle({
        title: (CurrentItem?.main as any)?.title!,
        titlePath: (CurrentItem?.main as any)?.titlePath
          ? `/en/${(CurrentItem?.main as any)?.titlePath}`
          : CurrentItem?.main.href,
        subTitle: (CurrentItem?.main as any)?.subTitle,
        describe: '',
      });
  }, [location]);

  return (
    <>
      <Box
        sx={{
          background: (theme) => theme.palette.background.default,
          display: 'flex',
          pl: 4,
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
            <StyledLink to={headerTitle.titlePath}>
              <Subtitle2 sx={{ fontWeight: '700', pl: 7 }}>
                {t(headerTitle.title)}
              </Subtitle2>
            </StyledLink>
            {headerTitle.subTitle && (
              <Body2 sx={{ fontWeight: '500' }}>
                {t(headerTitle.subTitle)}
              </Body2>
            )}
            {headerTitle.describe && (
              <Body2 sx={{ fontWeight: '500' }}>
                {t(headerTitle.describe)}
              </Body2>
            )}
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Body2 sx={{ fontWeight: '400' }}>
              {currentDate.format(' Do MMMM YYYY')}
            </Body2>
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
          <HeaderAvatar />
        </Box>
      </Box>
    </>
  );
};
const StyledLink = styled(Link)({
  color: 'black',
});
