import React from 'react'
import { Box } from '@flyksoft/design/components/importer';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';
import { MenuItem } from '@flyksoft/design/components/importer';
import { ButtonBase } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

type ShiftProps = {
  handleDelete: () => void;
  id: number;
};

export const Shift: React.FC<ShiftProps> = ({ handleDelete, id }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'end',
        gap: 3,
        pb: 4,
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Select label='Start Time'>
          {[
            { value: 'Start Time', lable: 'Start Time' },
            { value: 'Start Time', lable: 'Start Time' },
            { value: 'Start Time', lable: 'Start Time' },
            { value: 'Start Time', lable: 'Start Time' },
            { value: 'Start Time', lable: 'Start Time' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Box>
      <Box sx={{ flex: 1 }}>
        <Select label='End Time'>
          {[
            { value: 'End Time', lable: 'End Time' },
            { value: 'End Time', lable: 'End Time' },
            { value: 'End Time', lable: 'End Time' },
            { value: 'End Time', lable: 'End Time' },
            { value: 'End Time', lable: 'End Time' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Box>
      <ButtonBase onClick={() => handleDelete(id)} sx={{ mb: 1 }}>
        <DeleteSvg />
      </ButtonBase>
    </Box>
  );
};
