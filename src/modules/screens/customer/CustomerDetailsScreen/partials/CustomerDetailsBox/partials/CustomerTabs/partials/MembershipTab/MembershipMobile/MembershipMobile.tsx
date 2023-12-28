import {
  Badge,
  Box,
  ButtonBase,
  Caption,
  Overline,
  Subtitle3,
} from '@flyksoft/design/components';

export const MembershipMobile = () => {
  return (
    <>
      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          display: 'grid',
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
          py: 2,
        }}
      >
        <Subtitle3
          sx={{
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
            pb: 1,
            px: 2,
          }}
        >
          Bronze Membership
        </Subtitle3>
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            px: 2,
            pb: 2,
            alignItems: 'center',
            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          <Badge
            sx={{
              pl: 1,
              mr: 0.5,
              width: '10px',
              '& .MuiBadge-badge': {
                width: '10px',
                height: '10px',
                borderRadius: '50%',
              },
            }}
            color='success'
            overlap='circular'
            badgeContent=' '
            variant='dot'
          ></Badge>
          <Overline
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 12, xs: 10 },
            }}
          >
            Active
          </Overline>
          <Overline
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            |
          </Overline>
          <Overline
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            Next Billing on: May 10
          </Overline>
        </Box>

        <Box
          sx={{
            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          <Box sx={{ display: 'grid', gap: 1, pt: 2, pb: 1, px: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                CATEGORY SERVICE
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                }}
              >
                Skin Care
              </Subtitle3>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                #REMAINING
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 500,
                }}
              >
                3
              </Subtitle3>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          <Box sx={{ display: 'grid', gap: 1, pt: 2, pb: 1, px: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                CATEGORY SERVICE
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 600,
                }}
              >
                Skin Care
              </Subtitle3>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Caption
                sx={{
                  fontWeight: 600,
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                #REMAINING
              </Caption>
              <Subtitle3
                sx={{
                  fontWeight: 500,
                }}
              >
                3
              </Subtitle3>
            </Box>
          </Box>
        </Box>
      </Box>
      <ButtonBase sx={{ justifyContent: 'start', py: 2 }}>
        <Subtitle3
          sx={{
            color: (theme) => theme.palette.primary.main,
            borderBottom: (theme) => `1px solid ${theme.palette.primary.main}`,
            fontWeight: 600,
          }}
        >
          See All Membership Details
        </Subtitle3>
      </ButtonBase>
    </>
  );
};
