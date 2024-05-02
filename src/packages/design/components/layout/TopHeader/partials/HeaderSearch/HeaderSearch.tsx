import { useEffect } from 'react';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Select } from '@mui/material';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { TBranch } from 'types/business';

import { MenuItem } from '@flyksoft/design';
import { selectedBrandAtom } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/ManageBrandModal';

export const selectedBranchAtom = atomWithStorage<TBranch | undefined>(
  '@selectedBranch',
  undefined
);

export const HeaderSearch = () => {
  const { branches } = useGetBranches();
  const [selectedBranch, setSelectedBranch] = useAtom(selectedBrandAtom);

  useEffect(() => {
    if (!selectedBranch && branches && branches.length > 0) {
      setSelectedBranch(branches![0]);
    }
  }, [branches]);
  console.log('branchesHEADER: ', branches);
  return (
    <>
      <Select
        IconComponent={ArrowDropDownIcon}
        value={selectedBranch?.id ?? ''}
        onChange={(e) =>
          setSelectedBranch(
            branches?.results?.find((branch) => branch.id === e.target.value)
          )
        }
        sx={{
          borderRadius: (theme) => theme.spacing(3.3),
          height: '45px',
          minWidth: '293px',
          boxShadow: (theme) => theme.shadows[10],
          backgroundColor: (theme) => theme.palette.grey[100],
          borderWidth: '1px !important',
          borderColor: (theme) => theme.palette.grey[300],
        }}
      >
        {branches?.results?.map((branch) => (
          <MenuItem key={branch.id} value={branch.id}>
            {branch.name}
          </MenuItem>
        ))}
      </Select>
    </>
  );
};
