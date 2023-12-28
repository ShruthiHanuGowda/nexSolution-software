import { Body1, Body2, Box, H5, Subtitle3 } from '@flyksoft/design/components';

export const PackagesTab = () => {
  return (
    <>
      <H5
        sx={{
          pt: { lg: 4, xs: 2 },
          fontSize: { lg: 20, xs: 14 },
          fontWeight: 600,
        }}
      >
        This customer doesn’t have any active packages.{' '}
      </H5>

      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: 2,
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Body1
          sx={{
            display: 'flex',
            alignItems: 'center',
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
          }}
        >
          Christmas Special
          <Body2 sx={{ fontWeight: 500 }}> (Expire: 07-01-2024)</Body2>
        </Body1>

        <Box
          sx={{
            border: (theme) => `1px solid ${theme.palette.grey[400]}`,
          }}
        >
          <Box
            sx={{
              px: 4,
              pt: 2,
              pb: 1.5,
              display: 'flex',
              justifyContent: 'space-between',
              backgroundColor: (theme) => theme.palette.grey[300],
              borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
              borderRadius: `0 0 10px 10px`,
            }}
          >
            <Subtitle3
              sx={{
                fontWeight: 600,
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              SERVICE GROUP
            </Subtitle3>
            <Box sx={{ display: 'flex', gap: 4 }}>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                DISCOUNT PRICE
              </Subtitle3>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                QUANTITY
              </Subtitle3>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                GROUP PRICE
              </Subtitle3>
            </Box>
          </Box>
          <Box sx={{ px: 4, pt: 3, pb: 1.2, display: 'grid', gap: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Body1 sx={{ fontWeight: 600 }}>
                Short Haircut or Long Haircut
              </Body1>
              <Box sx={{ display: 'flex', gap: 32 }}>
                <Box sx={{ display: 'grid', gap: 0.5 }}>
                  <Body1 sx={{ fontWeight: 500 }}>AED 50.00</Body1>
                  <Subtitle3>Per Service</Subtitle3>
                </Box>
              </Box>
              <Body1 sx={{ fontWeight: 600 }}>1</Body1>
              <Body1 sx={{ fontWeight: 600 }}>AED 50.00</Body1>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Body1 sx={{ fontWeight: 600 }}>
                Short Haircut or Long Haircut
              </Body1>
              <Box sx={{ display: 'flex', gap: 32 }}>
                <Box sx={{ display: 'grid', gap: 0.5 }}>
                  <Body1 sx={{ fontWeight: 500 }}>AED 50.00</Body1>
                  <Subtitle3>Per Service</Subtitle3>
                </Box>
              </Box>
              <Body1 sx={{ fontWeight: 600 }}>1</Body1>
              <Body1 sx={{ fontWeight: 600 }}>AED 50.00</Body1>
            </Box>
          </Box>
        </Box>

        <Body1 sx={{ fontWeight: 600, textAlign: 'end' }}>
          Total Price: AED 70.00
        </Body1>
      </Box>
    </>
  );
};
