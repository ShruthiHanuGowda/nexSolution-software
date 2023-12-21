import { Subtitle2 } from '@flyksoft/design';
import { Box } from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes';

export const TopHeader = () => {
  const HEADER_TITLE = Object.values(ROUTES).find(
    (route) => route.main.href === location.pathname
  )?.main.title;

  return (
    <>
      <Box
        sx={{
          background: (theme) => theme.palette.background.default,
          display: 'flex',
          px: 2.5,
          py: 1.25,
          alignItems: 'center',
          justifyContent: 'space-between',
          borderRadius: '45px 0 0 0',
        }}
      >
        <Subtitle2>{HEADER_TITLE}</Subtitle2>
        {/* <Box
          sx={{
            display: 'flex',
            gap: 1,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              alignItems: 'center',
              cursor: 'pointer',
            }}
          >
            <Avatar
              badgeprops={{
                anchorOrigin: { vertical: 'top', horizontal: 'right' },
                overlap: 'circular',
                variant: 'dot',
              }}
              sx={{ width: 32, height: 32 }}
            />
            <ButtonBase
              sx={{
                display: 'flex',
                gap: 1,
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              <Body2>David</Body2>
            </ButtonBase>
          </Box>
        </Box> */}
      </Box>
    </>
  );
};
