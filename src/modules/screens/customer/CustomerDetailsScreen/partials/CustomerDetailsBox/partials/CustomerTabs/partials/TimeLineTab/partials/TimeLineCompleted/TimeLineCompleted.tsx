import { formatDate } from 'helpers/date';

import { Body1, Body2, Box, Divider } from '@flyksoft/design/components';

export const TimeLineCompleted = ({ timeLine }) => {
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
        boxShadow: (theme) => theme.shadows[15],
      }}
    >
      <Body2
        sx={{
          pb: { lg: 1, xs: 0 },
          color: (theme) => theme.palette.text.secondary,
          fontSize: { lg: 14, xs: 10 },
        }}
      >
        {timeLine?.date ? formatDate(timeLine?.date) : 'N/A'} . Sale (
        {timeLine?.status})
      </Body2>

      <Box>
        {timeLine?.items?.map((item) => (
          <Box
            key={item?.name}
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
              {item?.name}
            </Body1>
            <Body1
              sx={{
                fontSize: { lg: '16px', xs: '8px' },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 500,
              }}
            >
              {timeLine?.currencyType} {item?.price}
            </Body1>
          </Box>
        ))}
        {timeLine?.date && (
          <Body1
            sx={{
              fontSize: { lg: '16px', xs: '8px' },
              fontWight: { lg: 500, xs: 400 },
              color: (theme) => theme.palette.text.primary,
            }}
          >
            Date: {timeLine?.date ? formatDate(timeLine?.date) : 'N/A'}
          </Body1>
        )}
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
          {timeLine?.currencyType} {timeLine?.totalPrice}
        </Body1>
      </Box>

      {timeLine?.creditCard && (
        <>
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
              {timeLine?.currencyType} {timeLine?.creditCard}
            </Body1>
          </Box>
        </>
      )}
    </Box>
  );
};
