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
  handleDelete: (id: any) => void;
  handleStartTimeChange: (value) => void;
  handleEndTimeChange: (value) => void;
  id: string;
  startAt: string;
  endAt: string;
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
  // isNotWorking,
  // reason,
}) => {
  const matches = useMediaQuery('(max-width:450px)');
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
              fontSize: matches ? '10px' : '14px',
            },
          }}
          value={startAt}
          onChange={(value) => handleStartTimeChange(value)}
        >
          {timeArray.map((time, i) => (
            <MenuItem
              key={i}
              sx={{ fontSize: matches ? '10px' : '16px' }}
              value={time.value}
            >
              {time.lable}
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
              fontSize: matches ? '10px' : '14px',
            },
          }}
          value={endAt}
          onChange={(value) => handleEndTimeChange(value)}
        >
          {timeArray.map((time, i) => (
            <MenuItem
              key={i}
              sx={{ fontSize: matches ? '10px' : '16px' }}
              value={time.value}
            >
              {time.lable}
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
