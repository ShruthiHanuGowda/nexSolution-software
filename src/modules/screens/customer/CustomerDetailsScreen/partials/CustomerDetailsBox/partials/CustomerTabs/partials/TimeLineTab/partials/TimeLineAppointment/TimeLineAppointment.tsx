import { Body1, Body2, Box } from '@flyksoft/design/components';

export const TimeLineAppointment = () => {
  return (
    <Box
      sx={{
        mt: { lg: 5, xs: 2 },
        backgroundColor: (theme) => theme.palette.background.paper,
        py: 2,
        px: { lg: 4, xs: 2 },
        display: 'grid',
        gap: { lg: 2, xs: 2 },
        borderRadius: (theme) => theme.spacing(1.3),
        boxShadow: (theme) => theme.shadows[11],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
      }}
    >
      <Body2
        sx={{
          pb: { lg: 1, xs: 0 },
          color: (theme) => theme.palette.text.secondary,
        }}
      >
        14 November, 2023 . Sale#1 (Appointment)
      </Body2>

      <Box>
        <Body1
          sx={{
            fontSize: { lg: '16px', xs: '10px' },
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
            pb: 2,
          }}
        >
          Short Haircut
        </Body1>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { lg: 5, xs: 2 },
            pb: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { lg: 1, xs: 0.5 },
            }}
          >
            <Body2
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                fontWight: '400 !important',
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              with
            </Body2>
            <Body1
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 500,
              }}
            >
              Jenny Cooper
            </Body1>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { lg: 1, xs: 0.5 },
            }}
          >
            <Body2
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                fontWight: '400 !important',
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              request
            </Body2>
            <Body1
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 500,
              }}
            >
              Accept
            </Body1>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { lg: 5, xs: 2 },
            pb: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { lg: 1, xs: 0.5 },
            }}
          >
            <Body2
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                fontWight: '400 !important',

                color: (theme) => theme.palette.text.secondary,
              }}
            >
              at
            </Body2>
            <Body1
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 500,
              }}
            >
              5:00 PM
            </Body1>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { lg: 1, xs: 0.5 },
            }}
          >
            <Body2
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                fontWight: '400 !important',
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              for
            </Body2>
            <Body1
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 500,
              }}
            >
              1 hour
            </Body1>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
