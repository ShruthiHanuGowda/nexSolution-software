import { Body1, Box, Caption, Subtitle2 } from '@flyksoft/design';
import { MenuMobileIcon } from '@flyksoft/icons/svg';

import { HeaderLanguage, HeaderNotification, HeaderSearch } from './partials';

export const TopHeaderMobile = () => {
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
        <Box sx={{ display: 'flex', gap: 2.5 }}>
          <MenuMobileIcon />
          <Subtitle2 sx={{ color: (theme) => theme.palette.common.white }}>
            logo
          </Subtitle2>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <HeaderLanguage />
          <HeaderNotification />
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
          <Body1 sx={{ fontWeight: '700' }}>Dashboard</Body1>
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
