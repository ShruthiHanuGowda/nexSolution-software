import React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';

import { Body2 } from '@flyksoft/design';
import {
  ButtonBase,
  Grid,
  MenuItem,
} from '@flyksoft/design/components/importer';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

type ShiftProps = {
  handleDelete: () => void;
  handleStartTimeChange: (value) => void;
  handleEndTimeChange: (value) => void;
  id: number;
  startAt: string;
  endAt: string;
};

const timeArray = [
  { value: '8:00:00', lable: '8:00 AM' },
  { value: '9:00:00', lable: '9:00 AM' },
  { value: '10:00:00', lable: '10:00 AM' },
  { value: '11:00:00', lable: '11:00 AM' },
  { value: '12:00:00', lable: '12:00 AM' },
  { value: '13:00:00', lable: '13:00 PM' },
  { value: '14:00:00', lable: '14:00 PM' },
  { value: '15:00:00', lable: '15:00 PM' },
  { value: '16:00:00', lable: '16:00 PM' },
  { value: '17:00:00', lable: '17:00 PM' },
  { value: '18:00:00', lable: '18:00 PM' },
];

export const Shift: React.FC<ShiftProps> = ({
  handleDelete,
  handleStartTimeChange,
  handleEndTimeChange,
  id,
  startAt,
  endAt,
  isNotWorking,
  reason,
}) => {
  const matches = useMediaQuery('(max-width:450px)');
  console.log('isNotWorkin: ', isNotWorking);
  console.log('reason: ', reason);
  return (
    <Grid
      container
      item
      lg={12}
      sx={{
        alignItems: 'end',
        gap: { lg: 3, xs: 1 },
        pb: { lg: 4, xs: 1 },
      }}
      direction={'row'}
      alignItems={'center'}
      justifyContent={matches ? 'space-between' : 'center'}
    >
      <Grid item xs={5} lg={4}>
        <Body2 mb={1} fontSize={{ lg: 14, xs: 10 }} sx={{ color: '#101010' }}>
          Start Time
        </Body2>
        <Select
          sx={{
            fontSize: { lg: 14, xs: 10 },
            '& .MuiBox-root': {
              fontSize: '10px',
            },
          }}
          value={startAt}
          onChange={(value) => handleStartTimeChange(value)}
        >
          {timeArray.map((i) => (
            <MenuItem
              sx={{ fontSize: matches ? '10px' : '16px' }}
              value={i.value}
            >
              {i.lable}
            </MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid
        item
        lg={4}
        xs={5}
        sx={{ alignItems: 'center', justifyContent: 'center' }}
      >
        <Body2 mb={1} fontSize={{ lg: 14, xs: 10 }} sx={{ color: '#101010' }}>
          End Time
        </Body2>
        <Select
          sx={{
            fontSize: { lg: 14, xs: 10 },
            '& .MuiBox-root': {
              fontSize: '10px',
            },
          }}
          value={endAt}
          onChange={(value) => handleEndTimeChange(value)}
        >
          {[
            { value: '8:00:00', lable: '8:00 AM' },
            { value: '9:00:00', lable: '9:00 AM' },
            { value: '10:00:00', lable: '10:00 AM' },
            { value: '11:00:00', lable: '11:00 AM' },
            { value: '12:00:00', lable: '12:00 AM' },
            { value: '13:00:00', lable: '13:00 PM' },
            { value: '14:00:00', lable: '14:00 PM' },
            { value: '15:00:00', lable: '15:00 PM' },
            { value: '16:00:00', lable: '16:00 PM' },
            { value: '17:00:00', lable: '17:00 PM' },
            { value: '18:00:00', lable: '18:00 PM' },
          ].map((i) => (
            <MenuItem
              sx={{ fontSize: matches ? '10px' : '16px' }}
              value={i.value}
            >
              {i.lable}
            </MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid
        item
        lg={1}
        xs={1}
        sx={{ alignItems: 'center', justifyContent: 'center' }}
      >
        <ButtonBase onClick={() => handleDelete(id)} sx={{ mb: 1 }}>
          <DeleteSvg
            style={{
              width: matches ? '15px' : 'auto',
              height: matches ? '15px' : 'auto',
            }}
          />
        </ButtonBase>
      </Grid>
    </Grid>
  );
};
