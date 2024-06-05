import { UseQueryOptions, useQuery } from 'react-query';
import { postCreateNewGiftCards } from './getGiftCards';
import { authChecker } from 'apis/authCheck';

export const useCreateGiftCards = (
  data: newGiftCardsProps,
  option?: UseQueryOptions
) => {
  const checker = authChecker();
  const result = useQuery<any>(
    ['flyKsoft', 'giftcard', 'new', data],
    () => postCreateNewGiftCards(data, checker.branchId, checker.branchId),
    option
  );

  return result;
};
