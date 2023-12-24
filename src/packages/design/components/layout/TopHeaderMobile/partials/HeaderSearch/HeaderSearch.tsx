import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

import { MenuItem, Select } from '@flyksoft/design';

export const HeaderSearch = () => {
  return (
    <>
      <Select
        IconComponent={ArrowDropDownIcon}
        defaultValue={'Beautiful Minds Salon'}
        sx={{
          borderRadius: (theme) => theme.spacing(1.3),
          height: '45px',
          minWidth: '215px',
          boxShadow: (theme) => theme.shadows[10],
          backgroundColor: (theme) => theme.palette.grey[100],

          '.MuiOutlinedInput-notchedOutline': {
            border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          },
        }}
      >
        {[
          {
            value: 'Beautiful Minds Salon',
            label: 'Beautiful Minds Salon',
          },
          {
            value: 50,
            label: 50,
          },
        ].map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </>
  );
};
