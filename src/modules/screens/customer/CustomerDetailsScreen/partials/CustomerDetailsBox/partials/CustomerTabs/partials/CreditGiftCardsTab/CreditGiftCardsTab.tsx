import { Box, Button, H5 } from '@flyksoft/design/components';
import { AddSvg } from '@flyksoft/icons/svg';

import { GiftCardBox } from './partials/GiftCardBox';
import { CreditCardBox } from './partials';

export const CreditGiftCardsTab = () => {
  return (
    <Box sx={{ pt: { lg: 5, xs: 2 } }}>
      <Box sx={{ display: 'gride', gap: { lg: 4, xs: 2 } }}>
        <H5 sx={{ fontWeight: 500, fontSize: { lg: '20px', xs: '14px' } }}>
          Credit Cards
        </H5>
        <H5
          sx={{
            fontWeight: { lg: 500, xs: 400 },
            fontSize: { lg: '20px', xs: '14px' },
          }}
        >
          This customer doesn’t have any gift cards.{' '}
        </H5>
      </Box>

      <CreditCardBox />
      <Button
        sx={{ py: { lg: 1.5, xs: 1 }, mt: { lg: 6, xs: 3 }, mb: 9 }}
        size='medium'
        variant='contained'
        startIcon={<AddSvg />}
      >
        Add Credit Card
      </Button>
      <GiftCardBox />
      <Box sx={{ display: 'gride', gap: { lg: 4, xs: 2 } }}>
        <H5 sx={{ fontWeight: 500, fontSize: { lg: '20px', xs: '14px' } }}>
          Credit Cards
        </H5>
        <H5
          sx={{
            fontWeight: { lg: 500, xs: 400 },
            fontSize: { lg: '20px', xs: '14px' },
          }}
        >
          This customer doesn’t have any gift cards.{' '}
        </H5>
      </Box>
    </Box>
  );
};
