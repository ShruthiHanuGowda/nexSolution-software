import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import {
  UseQueryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from 'react-query';
import { getAllGiftCards, postCreateNewGiftCards } from './getGiftCards';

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
  page: number,
  itemCount: number,
  options?: UseQueryOptions
) => {
  const result = useQuery<any>(
    ['giftCard', 'allGiftCards', page],
    async () => await getAllGiftCards(page, itemCount),
    options
  );
  return result;
};
