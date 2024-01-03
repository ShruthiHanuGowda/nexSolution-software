import { FunctionComponent } from 'react';
import { Avatar } from '@mui/material';

import { Box, MenuItem, Select } from '@flyksoft/design/components';

export const EmployeesList: FunctionComponent<{
  key: string;
  name: string;
  avatar: string;
}> = (props) => {
  return (
    <Box sx={{ display: 'flex', gap: 1, pl: '70px' }}>
      <Avatar
        sx={{
          width: 36,
          height: 36,
        }}
        alt='employee list'
      />

      <Select
        sx={{
          border: '2px solid transparent',
          '&:hover': {
            border: '2px solid transparent !important',
          },
          '& .MuiSvgIcon-root': {
            right: '-8px',
          },
        }}
        defaultValue={props.name}
        fullWidth
      >
        {[
          { value: 'Saniya-V', lable: 'Saniya-V' },
          { value: 'Saniya-V', lable: 'Saniya-V' },
        ].map((i) => (
          <MenuItem value={i.value}>{i.lable}</MenuItem>
        ))}
      </Select>
    </Box>
  );
};
