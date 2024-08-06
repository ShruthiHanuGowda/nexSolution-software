import React from 'react';

import { Body2 } from '@flyksoft/design';
import {
  Box,
  ButtonBase,
  MenuItem,
} from '@flyksoft/design/components/importer';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

type ShiftProps = {
  handleDelete: (id:any) => void;
  handleStartTimeChange: (value) => void;
  handleEndTimeChange: (value) => void;
  id: string;
  startAt: string|null;
  endAt: string|null;
};

const timeArray = [
  { value: '1:00 AM', lable: '1:00 AM' },
  { value: '2:00 AM', lable: '2:00 AM' },
  { value: '3:00 AM', lable: '3:00 AM' },
  { value: '4:00 AM', lable: '4:00 AM' },
  { value: '5:00 AM', lable: '5:00 AM' },
  { value: '6:00 AM', lable: '6:00 AM' },
  { value: '7:00 AM', lable: '7:00 AM' },
  { value: '8:00 AM', lable: '8:00 AM' },
  { value: '9:00 AM', lable: '9:00 AM' },
  { value: '10:00 AM', lable: '10:00 AM' },
  { value: '11:00 AM', lable: '11:00 AM' },
  { value: '12:00 PM', lable: '12:00 PM' },
  { value: '1:00 PM', lable: '1:00 PM' },
  { value: '2:00 PM', lable: '2:00 PM' },
  { value: '3:00 PM', lable: '3:00 PM' },
  { value: '4:00 PM', lable: '4:00 PM' },
  { value: '5:00 PM', lable: '5:00 PM' },
  { value: '6:00 PM', lable: '6:00 PM' },
  { value: '7:00 PM', lable: '7:00 PM' },
  { value: '8:00 PM', lable: '8:00 PM' },
  { value: '9:00 PM', lable: '9:00 PM' },
  { value: '10:00 PM', lable: '10:00 PM' },
  { value: '11:00 PM', lable: '11:00 PM' },
  { value: '12:00 AM', lable: '12:00 AM' },
];

export const Shift: React.FC<ShiftProps> = ({
  handleDelete,
  handleStartTimeChange,
  handleEndTimeChange,
  id,
  startAt,
  endAt,
}) => {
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
        <Body2 mb={1} fontSize={14} sx={{ color: '#101010' }}>
          Start Time
        </Body2>
        <Select
          sx={{
            '& .MuiBox-root': {
              fontSize: '14px',
            },
          }}
          value={startAt}
          onChange={(value) => handleStartTimeChange(value)}
        >
          {timeArray.map((i) => (
            <MenuItem sx={{ fontSize: '16px' }} value={i.value}>
              {i.lable}
            </MenuItem>
          ))}
        </Select>
      </Box>
      <Box sx={{ flex: 1 }}>
        <Body2 mb={1} fontSize={14} sx={{ color: '#101010' }}>
          End Time
        </Body2>
        <Select
          sx={{
            '& .MuiBox-root': {
              fontSize: '14px',
            },
          }}
          value={endAt}
          onChange={(value) => handleEndTimeChange(value)}
        >
          {timeArray.map((i) => (
            <MenuItem sx={{ fontSize: '16px' }} value={i.value}>
              {i.lable}
            </MenuItem>
          ))}
        </Select>
      </Box>
      <ButtonBase onClick={() => handleDelete(id)} sx={{ mb: 1 }}>
        <DeleteSvg />
      </ButtonBase>
    </Box>
  );
};
