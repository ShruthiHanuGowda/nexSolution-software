import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQueryClient } from 'react-query';
import { postCreateNewGiftCards } from './getGiftCards';

export const useCreateGiftCards = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateNewGiftCard,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['giftcard', 'new'],
    mutationFn: async (body: newGiftCardsProps) => {
      await postCreateNewGiftCards(body);
    },
    onSuccess: () => {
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
