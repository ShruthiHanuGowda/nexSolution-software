import axios from 'axios';
import { getErrorText } from 'helpers/timeclock';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { TAPIListResult } from 'types/common';
import { TAddMembership, TMembership } from 'types/membership';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const useAddMembership = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { mutateAsync: addMembership } = useMutation({
    mutationKey: ['addMembership'],
    mutationFn: (data: TAddMembership) => {
      if (data.id) {
        return axios.put(`${BASE_URL}/membership`, {
          ...data,
        });
      }
      delete data.id;
      return axios.post(`${BASE_URL}/membership`, {
        ...data,
      });
    },
    onSuccess: () => {
      setAlert({
        open: true,
        severity: 'success',
        message: 'Successfully done!',
      });
      queryClient.refetchQueries(['membership']);
    },
    onError: (e) => {
      setAlert({
        open: true,
        severity: 'error',
        message: getErrorText(e),
      });
    },
  });

  return { addMembership };
};

export const useGetAllMemberships = () => {
  const { data: memberships, isLoading } = useQuery<
    TAPIListResult<TMembership>
  >({
    queryKey: ['membership', 'all'],
    queryFn: () => axios.get(`${BASE_URL}/memberships`).then((x) => x.data),
  });

  return { memberships, isLoading };
};

export interface GetMembershipDetailsResponse {
  allowAutoRenew: boolean;
  branch: string;
  currencyType: string;
  description: string;
  enableOnTopOfDailydeal: boolean;
  enableOnTopOfOtherDiscount: boolean;
  enableSaleOnline: boolean;
  expireMonths: number;
  id: string;
  items: {
    id: string,
    discount: string;
    products: {
      id: string;
      name: string;
      [property: string]: any;
    }[];
    quantity: number;
    services: {
      id: string;
      name: string;
      [property: string]: any;
    }[];
    [property: string]: any;
  }[];
  name: string;
  period: "monthly" | "quaterly" | "yearly";
  price: number;
  priceCustomization: number;
  productDiscount: {
    discount: number;
    isActive: boolean;
    [property: string]: any;
  }
  ;
  rewardPoints: number;
  serviceDiscount: {
    discount: number;
    isActive: boolean;
    [property: string]: any;
  }
  ;
  vat: string;
  [property: string]: any;
}


export const useGetMembershipSettingsDetails = (id?: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { data: membership, isLoading } = useQuery<GetMembershipDetailsResponse | undefined>({
    queryKey: ['membership', id, branchId],
    queryFn: () => {
      if (!id) {
        return;
      }
      return axios.get(`${BASE_URL}/membership/${id}/details`).then((x) => x.data as GetMembershipDetailsResponse)
    },
    enabled: !!id,
  });

  return { membership, isLoading };
};

export const useDeleteMemebership = () => {
  const setAlert = useSetAtom(alertAtom);
  const queryClient = useQueryClient();
  const { mutateAsync: deleteMutation } = useMutation({
    mutationKey: ['mutation', 'delete'],
    mutationFn: (id: string) => axios.delete(`${BASE_URL}/membership/${id}`),
    onSuccess: () => {
      setAlert({
        open: true,
        severity: 'success',
        message: 'Membership deleted successfully!',
      });
      queryClient.refetchQueries(['membership']);
    },
    onError: (e) => {
      setAlert({
        open: true,
        severity: 'error',
        message: getErrorText(e),
      });
    },
  });

  return { deleteMutation };
};
