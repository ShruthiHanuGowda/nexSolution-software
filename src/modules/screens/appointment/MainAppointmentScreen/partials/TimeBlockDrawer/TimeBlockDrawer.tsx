import React, { Dispatch, SetStateAction } from 'react';

import {
  Body1,
  Body2,
  Box,
  Button,
  Divider,
  H5,
  InputText,
  MenuItem,
  Select,
} from '@flyksoft/design/components';

import { TimeBoxType } from '../../MainAppointmentScreen';
type TimeBlockDrawerProps = {
  setTimeBox: Dispatch<SetStateAction<TimeBoxType>>;
  timeBox: TimeBoxType;
  reason?: string;
  onCreate: () => void;
};
export const TimeBlockDrawer = (props: TimeBlockDrawerProps) => {
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 650,
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <H5 sx={{ p: 3 }}>New Time Block</H5>
        <Divider />
        <Box sx={{ display: 'flex', gap: 1, p: 3 }}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
            }}
          >
            Location:
          </Body2>
          <Body1 sx={{ fontWeight: 600 }}>Beautiful Minds Salon</Body1>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'grid', gap: 5 }}>
          <Select
            onChange={(value) => {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              props.setTimeBox((prev) => ({
                ...prev,
                minutes: value ?? 60,
              }));
            }}
            defaultValue='Select a time'
            fullWidth
          >
            {[
              { value: 30, lable: '30 min' },
              { value: 60, lable: '60 min' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
          <InputText size='small' placeholder='Type reason' />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
        <Button onClick={() => props.setTimeBox(null)} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={props.onCreate}
        >
          Create
        </Button>
      </Box>
    </Box>
  );
};
