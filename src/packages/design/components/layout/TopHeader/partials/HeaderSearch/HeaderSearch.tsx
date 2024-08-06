import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Select } from '@mui/material';
import { useGetBranchesList } from 'apis/settings/Business/branch';
import { useAtom } from 'jotai';
import { useEffect } from 'react';
import { selectedBranchAtom } from 'store/jotai/branch';

import { MenuItem } from '@flyksoft/design';

export const HeaderSearch = () => {
  const { branches } = useGetBranchesList();
  const [selectedBranch, setSelectedBranch] = useAtom(selectedBranchAtom);
  // const setSelectedItems = useSetAtom(selectedEmployeeItemsAtom);

  useEffect(() => {
    if (!selectedBranch && branches && branches.length > 0) {
      setSelectedBranch(branches![0]);
    }
    console.log(branches);

  }, [branches]);
  return (
    <>
      <Select
        IconComponent={ArrowDropDownIcon}
        value={selectedBranch?.id ?? ''}
        onChange={(e) => {
          setSelectedBranch(
            branches?.find((branch) => branch.id === e.target.value)
          );
          // setSelectedItems([]);
        }}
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
        {branches?.map((branch) => (
          <MenuItem key={branch.id} value={branch.id}>
            {branch.name}
          </MenuItem>
        ))}
      </Select>
    </>
  );
};
