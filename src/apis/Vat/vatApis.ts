import { useQuery } from 'react-query';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { TAPIListResult } from 'types/common';
import { TVat } from 'types/vat';

import { BASE_URL } from '@flyksoft/helpers/constants';

export const useGetVatsQuery = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  return useQuery<TAPIListResult<TVat>>({
    queryKey: ['vats'],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/vats`, {
          params: { branchId },
        })
        .then((x) => x.data),
    enabled: !!branchId,
  });
};
