import { useQuery } from 'react-query';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { TAPIListResult } from 'types/common';
import { TVat } from 'types/vat';

import { selectedBranchAtom } from '@flyksoft/design/components/layout/TopHeader/partials';
import { BASE_URL } from '@flyksoft/helpers/constants';

const fetchVats = async (accessToken: string, branchId: string) => {
  const token = accessToken;

  const response = await fetch(`${BASE_URL}/vats`, {
    headers: {
      token: token,
      branchId: branchId,
    },
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export const useGetVatsQuery = (branchId?: string) => {
  const selectedBranch = useAtomValue(selectedBranchAtom);
  return useQuery<TAPIListResult<TVat>>({
    queryKey: ['vats'],
    queryFn: () =>
      axios
        .get(`${BASE_URL}/vats`, {
          params: { branchId: selectedBranch?.id || branchId },
        })
        .then((x) => x.data),
  });
};
