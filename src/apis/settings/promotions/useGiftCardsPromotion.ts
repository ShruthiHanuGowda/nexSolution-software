import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { ROUTES } from '@flyksoft/routes/router';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery } from 'react-query';
import { useNavigate } from 'react-router-dom';
import {
  getAllGiftCardsPromote,
  getAllGiftCardsPromoteRequest,
  getAllGiftCardsPromoteResponse,
  getGiftCardsPromoteDetails,
  giftCardPromoteDetailsResponse,
  postNewGiftCardPromote,
  postNewGiftCardPromoteRequest,
} from './getGiftCardsPromotion';

export const useCreateGiftCardPromotion = () => {
  const navigate = useNavigate();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateNewGiftCardPromotion,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['giftCard', 'newGiftCardPromotion'],
    mutationFn: async (body: postNewGiftCardPromoteRequest) => {
      await postNewGiftCardPromote(body);
    },
    onSuccess: () => {
      setAlert({
        open: true,
        message: `GiftCard Promotion created successfully!`,
        severity: 'success',
      });
      navigate(
        ROUTES.SETTING_GIFT_CARD_SCREEN_PROMOTION.main.href
      )
    },
    onError: (e) => {
      setAlert({
        open: true,
        message: `GiftCard Promotion created unsuccessfully!`,
        severity: 'error',
      });
    },
  });
  return { handleCreateNewGiftCardPromotion, isLoading, isSuccess };
};

export const useAllGiftCardsPromotion = (
  data: getAllGiftCardsPromoteRequest,
  options?: any
) => {
  const result = useQuery<getAllGiftCardsPromoteResponse>(
    ['giftCard', 'allGiftCardsPromotion', data],
    async () => await getAllGiftCardsPromote(data),
    options
  );
  return result;
};

export const useGetGiftCardPromotionDetails = (id: string, options?: any) => {
  const result = useQuery<giftCardPromoteDetailsResponse>(
    ['giftCard', 'giftcardpromotiondetails', id],
    async () => await getGiftCardsPromoteDetails(id),
    options
  );
  return result;
};
