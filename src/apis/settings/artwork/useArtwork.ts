import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { giftCardArtwork } from 'types/Setting/GiftCards/giftCards';
import {
  deleteGiftCardArtWork,
  getAllGiftCardsArtWork,
  postGiftCardArtWork,
} from './getArtwork';

export const useCreateGiftCardArtwork = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleCreateNewGiftCardArtwork,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['giftCard', 'newGiftCardsartwork'],
    mutationFn: async (image: string) => {
      await postGiftCardArtWork(image);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['giftCard', 'allGiftCardsartwork'],
      });
      setAlert({
        open: true,
        message: `GiftCard artwork created successfully!`,
        severity: 'success',
      });
    },
    onError: (e) => {
      setAlert({
        open: true,
        message: `GiftCard artWork created unsuccessfully!`,
        severity: 'error',
      });
      {
        e &&
          setAlert({
            open: true,
            message: String(e),
            severity: 'error',
          });
      }
    },
  });
  return { handleCreateNewGiftCardArtwork, isLoading, isSuccess };
};

export const usedeleteeGiftCardArtwork = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const {
    mutateAsync: handleDeleteGiftCardArtwork,
    isLoading,
    isSuccess,
  } = useMutation({
    mutationKey: ['giftCard', 'newGiftCardsartwork'],
    mutationFn: async (image: string) => {
      await deleteGiftCardArtWork(image);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['giftCard', 'allGiftCardsartwork'],
      });
      setAlert({
        open: true,
        message: `GiftCard artwork delete successfully!`,
        severity: 'success',
      });
    },
    onError: (e) => {
      setAlert({
        open: true,
        message: `GiftCard artWork delete unsuccessfully!`,
        severity: 'error',
      });
      {
        e &&
          setAlert({
            open: true,
            message: String(e),
            severity: 'error',
          });
      }
    },
  });
  return { handleDeleteGiftCardArtwork, isLoading, isSuccess };
};

export const useAllGiftCardsArtwork = (options?: any) => {
  const result = useQuery<giftCardArtwork>(
    ['giftCard', 'allGiftCardsartwork'],
    async () => await getAllGiftCardsArtWork(),
    options
  );
  return result;
};
