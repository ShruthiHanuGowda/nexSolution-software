import {
  Body2,
  Box,
  Caption,
  Overline,
  Subtitle3,
} from '@flyksoft/design/components';

export const PackageTabMobile = () => {
  return (
    <>
      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          display: 'grid',
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Subtitle3
          sx={{
            display: 'flex',
            alignItems: 'center',
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
            gap: 0.3,
            p: 2,
            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          Christmas Special
          <Subtitle3 sx={{ fontWeight: 500 }}> (Expire: 07-01-2024)</Subtitle3>
        </Subtitle3>

        <Box
          sx={{
            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          <Box sx={{ display: 'grid', gap: 1, py: 2, px: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                SERVICE GROUP
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                }}
              >
                Short Haircut or Long Haircut
              </Subtitle3>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                DISCOUNT PRICE
              </Caption>
              <Box sx={{ display: 'grid' }}>
                <Subtitle3
                  sx={{
                    fontWeight: 500,
                  }}
                >
                  AED 50.00
                </Subtitle3>
                <Overline>Per Service</Overline>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                QUANTITY
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 500,
                }}
              >
                1
              </Subtitle3>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                GROUP PRICE
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 500,
                }}
              >
                AED 50.00
              </Subtitle3>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          <Box sx={{ display: 'grid', gap: 1, py: 2, px: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                SERVICE GROUP
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                }}
              >
                Pedicure or Manicure
              </Subtitle3>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                DISCOUNT PRICE
              </Caption>
              <Box sx={{ display: 'grid' }}>
                <Subtitle3
                  sx={{
                    fontWeight: 500,
                  }}
                >
                  AED 50.00
                </Subtitle3>
                <Overline>Per Service</Overline>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                QUANTITY
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 500,
                }}
              >
                1
              </Subtitle3>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                GROUP PRICE
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 500,
                }}
              >
                AED 50.00
              </Subtitle3>
            </Box>
          </Box>
        </Box>

        <Body2 sx={{ fontWeight: 600, textAlign: 'end', py: 2, px: 1.2 }}>
          Total Price: AED 70.00
        </Body2>
      </Box>
    </>
  );
};
