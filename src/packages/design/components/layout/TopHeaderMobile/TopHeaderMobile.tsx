import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useAtom } from 'jotai';

import {
  Body1,
  Box,
  ButtonBase,
  Caption,
  Drawer,
  H5,
  LeftSidebarMenuItems,
  Subtitle2,
} from '@flyksoft/design';
import { LeftTailedArrow, MenuMobileIcon } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { HeaderAvatar } from './partials/HeaderAvatar';
import { HeaderLanguage, HeaderNotification, HeaderSearch } from './partials';

export const TopHeaderMobile = () => {
  const matches = useMediaQuery('(max-width:450px)');
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [headerTitle, setHeaderTitle] = useAtom(headerTitleAtom);
  const location = useLocation();
  const HEADER_TITLE = Object.values(ROUTES).find(
    (route) => route.main.href === location.pathname
  )?.main.title;

  useEffect(() => {
    setHeaderTitle({
      title: HEADER_TITLE!,
      subTitle: '',
      describe: '',
    });
    setOpenMenu(false);
  }, [location]);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 1.5,
        }}
      >
        <Drawer
          sx={{
            borderRadius: 0,
            height: 'calc(100vh - 70px)',
            top: 'unset',
            bottom: 0,
          }}
          hideBackdrop
          anchor='bottom'
          open={openMenu}
          onClose={() => {
            setOpenMenu(false);
          }}
        >
          <Box
            sx={{
              height: 'calc(100vh - 70px)',
            }}
          >
            <H5
              sx={{
                px: 3,
                py: 3,
                pb: 2.5,
              }}
            >
              Menu
            </H5>
            <LeftSidebarMenuItems mobileDeign openLeftSidebar={true} />
          </Box>
        </Drawer>
        <Box sx={{ display: 'flex', gap: 2.5 }}>
          <ButtonBase onClick={() => setOpenMenu((prev) => !prev)}>
            <MenuMobileIcon />
          </ButtonBase>
          <Subtitle2 sx={{ color: (theme) => theme.palette.common.white }}>
            logo
          </Subtitle2>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <HeaderLanguage />
          <HeaderNotification />
          <HeaderAvatar />
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.default,
          p: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
            }}
          >
            <Body1
              sx={{ fontWeight: '700', alignItems: 'center', display: 'flex' }}
              onClick={() => {
                matches && navigate(-1);
              }}
            >
              {matches && <LeftTailedArrow />}
              {headerTitle.title}
            </Body1>
            {headerTitle.subTitle && (
              <Caption sx={{ fontWeight: 400, mb: 0.25 }}>
                {headerTitle.subTitle}
              </Caption>
            )}
            {headerTitle.describe && (
              <Caption sx={{ fontWeight: 400, mb: 0.25 }}>
                {headerTitle.describe}
              </Caption>
            )}
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Caption sx={{ fontWeight: '500' }}>Tuesday,</Caption>
            <Caption sx={{ fontWeight: '300' }}>7 November 2023</Caption>
          </Box>
        </Box>

        <HeaderSearch />
      </Box>
    </>
  );
};
