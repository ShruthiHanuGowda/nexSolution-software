import { useGetCustomerCards } from 'apis/Customer/customerApi';
import { useParams } from 'react-router-dom';

import { Box, H5 } from '@flyksoft/design/components';

import { Skeleton } from '@mui/material';
import { GiftCardBox } from './partials/GiftCardBox';

export const CreditGiftCardsTab = () => {
  // const [openCreditModal, setOpenCreditModal] = useState<boolean>(false);
  const { id } = useParams();
  const { data: cards, isLoading } = useGetCustomerCards(id!);

  if (isLoading) {
    return (
      <>
        <Skeleton variant='rectangular' width={"100%"} height={"130px"} sx={{ mt: 1 }} />
        <Skeleton variant='rectangular' width={"100%"} height={"130px"} sx={{ mt: 1 }} />
        <Skeleton variant='rectangular' width={"100%"} height={"130px"} sx={{ mt: 1 }} />
      </>
    );
  }
  return (
    <>
      <Box sx={{ pt: { lg: 5, xs: 2 } }}>
        <Box sx={{ display: 'gride', gap: { lg: 4, xs: 2 } }}>
          <H5 sx={{ fontWeight: 500, fontSize: { lg: '20px', xs: '14px' } }}>
            Gift Cards
          </H5>
          {(cards?.giftCards?.length ?? 0) > 0 ? (
            cards?.giftCards?.map((card) => <GiftCardBox card={card} />)
          ) : (
            <H5
              sx={{
                fontWeight: { lg: 500, xs: 400 },
                fontSize: { lg: '18px', xs: '14px' },
              }}
            >
              This customer doesn’t have any gift cards.{' '}
            </H5>
          )}
        </Box>
      </Box>
      {/* <CreditCardModal
        open={openCreditModal}
        onClose={() => setOpenCreditModal(false)}
        title='Add Credit Card'
      /> */}
    </>
  );
};
