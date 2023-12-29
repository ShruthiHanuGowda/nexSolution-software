import {
  Body1,
  Body2,
  Box,
  ButtonBase,
  Subtitle2,
} from '@flyksoft/design/components';
import { EditSvg } from '@flyksoft/icons/svg';

export const GiftCardBox = () => {
  return (
    <Box sx={{ pt: { lg: 9, xs: 10 }, pb: 2 }}>
      <Subtitle2 sx={{ fontSize: { lg: 20, xs: 14 } }}>Gift Cards</Subtitle2>

      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 3, xs: 2 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: { lg: 16, xs: 12 },
            }}
          >
            Visa ending in 7032
          </Body1>
          <ButtonBase>
            <EditSvg />
          </ButtonBase>
        </Box>

        <Box sx={{ display: 'flex', gap: { lg: 9, xs: 6.5 } }}>
          <Box sx={{ display: 'grid', gap: { lg: 2, xs: 1 } }}>
            <Body2
              sx={{
                fontSize: { lg: 14, xs: 10 },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Expires
            </Body2>
            <Body2
              sx={{
                fontSize: { lg: 16, xs: 12 },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
            >
              8/10/2024
            </Body2>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 2, xs: 1 } }}>
            <Body2
              sx={{
                fontSize: { lg: 14, xs: 10 },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Cardholder Name
            </Body2>
            <Body2
              sx={{
                fontSize: { lg: 16, xs: 12 },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
            >
              Martin Peter
            </Body2>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
