import { useMutation, useQuery } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { TBusinessDetails } from 'types/business';

import { BASE_URL } from '@flyksoft/helpers/constants';

const useBusinessDetails = () => {
  const auth = useAtomValue(loginResponseAtom);

  const {
    data: businessDetails,
    isLoading: businessDetailsLoading,
    refetch: refetchBusinessDetails,
  } = useQuery<TBusinessDetails>({
    queryKey: ['business-details', auth?.accessToken],
    queryFn: () => axios.get(`${BASE_URL}/business`).then((x) => x.data),
    enabled: !!auth?.accessToken,
  });

  const {
    mutateAsync: changeBusinessDetails,
    isLoading: changeBusinessDetailsLoading,
  } = useMutation({
    mutationFn: (values: TBusinessDetails) =>
      axios.put(`${BASE_URL}/business`, values),
    onSuccess: () => {
      refetchBusinessDetails();
    },
  });

  return {
    businessDetails,
    businessDetailsLoading,
    changeBusinessDetails,
    changeBusinessDetailsLoading,
  };
};

export default useBusinessDetails;
