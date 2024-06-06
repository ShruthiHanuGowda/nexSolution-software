import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  GiftCardsDetailsProps,
  GiftCardsResultProps,
  newGiftCardsProps,
} from 'types/Setting/GiftCards/giftCards';
import {
  getAllGiftCards,
  getAllGiftCardsRequest,
  getGiftCardsDetails,
  postCreateNewGiftCards,
} from './getGiftCards';

export const useCreateGiftCards = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateNewGiftCard,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['giftCard', 'newGiftCard'],
    mutationFn: async (body: newGiftCardsProps) => {
      await postCreateNewGiftCards(body);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['giftCard', 'allGiftCards', '1'],
      });
      setAlert({
        open: true,
        message: `GiftCard created successfully!`,
        severity: 'success',
      });
    },
    onError: (e) => {
      setAlert({
        open: true,
        message: `GiftCard created unsuccessfully!`,
        severity: 'error',
      });
    },
  });
  return { handleCreateNewGiftCard, isLoading, isSuccess };
};

export const useAllGiftCards = (
  data: getAllGiftCardsRequest,
  options?: any
) => {
  const result = useQuery<GiftCardsResultProps>(
    ['giftCard', 'allGiftCards', data],
    async () => await getAllGiftCards(data),
    options
  );
  return result;
};

export const useGetGiftCardDetails = (id: string, options?: any) => {
  const result = useQuery<GiftCardsDetailsProps>(
    ['giftCard', 'allGiftCards', id],
    async () => await getGiftCardsDetails(id),
    options
  );
  return result;
};
