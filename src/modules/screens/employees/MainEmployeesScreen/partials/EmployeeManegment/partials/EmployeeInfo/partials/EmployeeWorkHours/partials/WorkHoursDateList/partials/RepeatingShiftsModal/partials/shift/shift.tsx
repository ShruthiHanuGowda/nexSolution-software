import useMediaQuery from '@mui/material/useMediaQuery';
import React from 'react';

import { Body2 } from '@flyksoft/design';
import {
  ButtonBase,
  Grid
} from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { FormLabel } from '@mui/material';
import { TimePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const matches = useMediaQuery('(max-width:450px)');
  console.log("startAt", startAt, endAt, handleStartTimeChange, handleEndTimeChange)
  return (
    <Grid
      container
      item
      lg={12}
      sx={{
        alignItems: 'end',
        // gap: { lg: 3, xs: 1 },
        pb: { lg: 4, xs: 1 },
      }}
      direction={'row'}
      alignItems={'center'}
      justifyContent={matches ? 'space-between' : 'center'}
    >
      <Grid item xs={5} lg={4}>
        <Body2 mb={1} fontSize={{ lg: 14, xs: 10 }} sx={{ color: '#101010', marginLeft: "45px" }}>
          Start Time
        </Body2>
        {/* <Select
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
        </Select> */}
        <Grid lg={10}>
          <FormLabel
            sx={{
              marginBottom: '1rem',
              color: 'black',
              fontWeight: 500,
              fontSize: '14px',
            }}
          ></FormLabel>
          <TimePicker sx={{
            "& input": {
              padding: "10px !important"
            }
          }}
            value={dayjs(startAt, 'HH:mm:ss')}
            // value={dayjs(item?.startAt, 'HH:mm:ss')}
            // onChange={(e) => e && handleStartAtChange(e.format('HH:mm:ss'), vHour.weekDay)}
            // onChange={(value) => handleStartTimeChange(value)}
            onChange={(e) => e && handleStartTimeChange(e.format('HH:mm:ss'))}
          />
        </Grid>

      </Grid>
      <Grid lg={0.5} style={{ paddingTop: '-10px' }}>
        <Body2 sx={{
          marginBottom: '10px !important', // Move up slightly
          // Additional styles can be added here
        }}>{t('to')}</Body2>
      </Grid>
      <Grid
        item
        lg={4}
        xs={5}
        sx={{ alignItems: 'center', justifyContent: 'center' }}
      >
        <Body2 mb={1} fontSize={{ lg: 14, xs: 10 }} sx={{ color: '#101010', marginLeft: "45px" }}>
          End Time
        </Body2>
        {/* <Select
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
        </Select> */}
        {/* <Grid lg={0.5}>
          <Body2>{t('to')}</Body2>
        </Grid> */}
        <Grid lg={10}>
          <FormLabel
            sx={{
              marginBottom: '1rem',
              marginTop: '.4rem',
              color: 'black',
              fontWeight: 500,
              fontSize: '14px',
            }}
          ></FormLabel>
          <TimePicker sx={{
            "& input": {
              padding: "10px !important"
            }
          }}
            value={dayjs(endAt, 'HH:mm:ss')}
            // onChange={(e) => e && handleEndAtChange(e.format('HH:mm:ss'), vHour.weekDay)}
            // onChange={(value) => handleEndTimeChange(value)}
            onChange={(e) => e && handleEndTimeChange(e.format('HH:mm:ss'))}
          />
        </Grid>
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


// <Grid lg={5.5}>
// <FormLabel
//   sx={{
//     marginBottom: '1rem',
//     color: 'black',
//     fontWeight: 500,
//     fontSize: '14px',
//   }}
// ></FormLabel>
// <TimePicker sx={{
//   "& input": {
//     padding: "10px !important"
//   }
// }}
//   value={dayjs(item?.startAt, 'HH:mm:ss')}
// // onChange={(e) => e && handleStartAtChange(e.format('HH:mm:ss'), vHour.weekDay)}
// />
// </Grid>
// <Grid lg={0.5}>
// <Body2>{t('to')}</Body2>
// </Grid>
// <Grid lg={5.5}>
// <FormLabel
//   sx={{
//     marginBottom: '1rem',
//     marginTop: '.4rem',
//     color: 'black',
//     fontWeight: 500,
//     fontSize: '14px',
//   }}
// ></FormLabel>
// <TimePicker sx={{
//   "& input": {
//     padding: "10px !important"
//   }
// }}
//   value={dayjs(item?.endAt, 'HH:mm:ss')}
// // onChange={(e) => e && handleEndAtChange(e.format('HH:mm:ss'), vHour.weekDay)}
// />
// </Grid>