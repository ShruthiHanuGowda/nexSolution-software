import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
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
  const queryClient = useQueryClient();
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
      queryClient.refetchQueries({
        queryKey: ['giftCard', 'allGiftCardsPromotion', '1'],
      });
      setAlert({
        open: true,
        message: `GiftCard Promotion created successfully!`,
        severity: 'success',
      });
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
