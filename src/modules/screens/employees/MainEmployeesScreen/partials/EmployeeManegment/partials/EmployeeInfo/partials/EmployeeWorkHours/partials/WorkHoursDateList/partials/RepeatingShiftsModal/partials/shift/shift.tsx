import React from 'react';
import { Box } from '@flyksoft/design/components/importer';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';
import { MenuItem } from '@flyksoft/design/components/importer';
import { ButtonBase } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { Body2 } from '@flyksoft/design';

type ShiftProps = {
  handleDelete: () => void;
  handleStartTimeChange: (value) => void;
  handleEndTimeChange: (value) => void;
  id: number;
  startAt: string;
  endAt: string;
};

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
        <Body2 fontSize={14} sx={{ color: '#101010' }}>
          Start Time
        </Body2>
        <Select
          value={startAt}
          onChange={(value) => handleStartTimeChange(value)}
        >
          {[
            { value: '8:00:00', lable: '8:00:00' },
            { value: '9:00:00', lable: '9:00:00' },
            { value: '10:00:00', lable: '10:00:00' },
            { value: '11:00:00', lable: '11:00:00' },
            { value: '12:00:00', lable: '12:00:00' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Box>
      <Box sx={{ flex: 1 }}>
        <Body2 fontSize={14} sx={{ color: '#101010' }}>
          End Time
        </Body2>
        <Select value={endAt} onChange={(value) => handleEndTimeChange(value)}>
          {[
            { value: '13:00:00', lable: '13:00:00' },
            { value: '14:00:00', lable: '14:00:00' },
            { value: '15:00:00', lable: '15:00:00' },
            { value: '16:00:00', lable: '16:00:00' },
            { value: '17:00:00', lable: '17:00:00' },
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
