import { Body1, Body2, Box, Divider } from '@flyksoft/design/components';

export const TimeLineBook = () => {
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
        14 November, 2023 . Sale#1 (Book)
      </Body2>

      <Box>
        <Box
          sx={{
            pb: { lg: 2, xs: 0 },
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Body1
            sx={{
              fontSize: { lg: '16px', xs: '10px' },
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
          >
            Short Haircut
          </Body1>
          <Body1
            sx={{
              fontSize: { lg: '16px', xs: '8px' },
              color: (theme) => theme.palette.text.primary,
              fontWeight: 500,
            }}
          >
            AED 30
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
      </Box>
      <Divider />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Body1
          sx={{
            fontSize: { lg: '16px', xs: '10px' },
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
          }}
        >
          Total
        </Body1>
        <Body1
          sx={{
            fontSize: { lg: '16px', xs: '8px' },
            color: (theme) => theme.palette.text.primary,
            fontWeight: 500,
          }}
        >
          AED 30
        </Body1>
      </Box>

      <Divider />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Body1
          sx={{
            fontSize: { lg: '16px', xs: '10px' },
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
          }}
        >
          Credit Card
        </Body1>
        <Body1
          sx={{
            fontSize: { lg: '16px', xs: '8px' },
            color: (theme) => theme.palette.text.primary,
            fontWeight: 500,
          }}
        >
          AED 30
        </Body1>
      </Box>
    </Box>
  );
};
