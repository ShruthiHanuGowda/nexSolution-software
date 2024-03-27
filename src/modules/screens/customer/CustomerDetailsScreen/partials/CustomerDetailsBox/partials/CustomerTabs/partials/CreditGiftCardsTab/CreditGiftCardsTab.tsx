import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetCustomerCards } from 'apis/Customer/customerApi';

import { Box, H5 } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

import { CreditCardModal } from './partials/CreditCardModal/CreditCardModal';
import { GiftCardBox } from './partials/GiftCardBox';

export const CreditGiftCardsTab = () => {
  const [openCreditModal, setOpenCreditModal] = useState<boolean>(false);
  const { id } = useParams();
  const { data: cards, isLoading } = useGetCustomerCards(id, BRANCH_ID);

  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <Box sx={{ pt: { lg: 5, xs: 2 } }}>
        {/* <Box sx={{ display: 'gride', gap: { lg: 4, xs: 2 } }}>
          <H5 sx={{ fontWeight: 500, fontSize: { lg: '20px', xs: '14px' } }}>
            Credit Cards
          </H5>
          {cards?.creditCards?.length > 0 ? (
            cards?.creditCards?.map((card) => <CreditCardBox card={card} />)
          ) : (
            <H5
              sx={{
                fontWeight: { lg: 500, xs: 400 },
                fontSize: { lg: '20px', xs: '14px' },
              }}
            >
              This customer doesn’t have any credit cards on file.{' '}
            </H5>
          )}
        </Box> */}

        {/* <Button
          sx={{ py: { lg: 1.5, xs: 1 }, mt: { lg: 6, xs: 3 }, mb: 9 }}
          size='medium'
          variant='contained'
          startIcon={<AddSvg />}
          onClick={() => setOpenCreditModal(true)}
        >
          Add Credit Card
        </Button> */}
        <Box sx={{ display: 'gride', gap: { lg: 4, xs: 2 } }}>
          <H5 sx={{ fontWeight: 500, fontSize: { lg: '20px', xs: '14px' } }}>
            Gift Cards
          </H5>
          {cards?.giftCards?.length > 0 ? (
            cards?.giftCards?.map((card) => <GiftCardBox card={card} />)
          ) : (
            <H5
              sx={{
                fontWeight: { lg: 500, xs: 400 },
                fontSize: { lg: '20px', xs: '14px' },
              }}
            >
              This customer doesn’t have any gift cards.{' '}
            </H5>
          )}
        </Box>
      </Box>
      <CreditCardModal
        open={openCreditModal}
        onClose={() => setOpenCreditModal(false)}
        title='Add Credit Card'
      />
    </>
  );
};
