import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useQuery } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { TAPIListResult } from 'types/common';
import { TVat } from 'types/vat';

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
