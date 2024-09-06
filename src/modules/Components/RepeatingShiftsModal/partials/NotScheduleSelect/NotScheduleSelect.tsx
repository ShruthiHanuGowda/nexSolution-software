import MenuItem from '@mui/material/MenuItem';
import React from 'react';

import { Body2, Grid, Select } from '@flyksoft/design/components';

interface INotScheduleSelect {
  reason?: 'other ' | 'closed' | string;
  handleSetReason: (value: string) => void;
}

export const NotScheduleSelect: React.FC<INotScheduleSelect> = (props) => {
  return (
    <Grid item lg={5} xs={12} sx={{ width: '100%' }}>
      <Body2
        sx={{
          color: (theme: any) => theme.palette.text.primary,
          fontWeight: 600,
          fontSize: 13,
        }}
        mb={1}
      >
        Reason
      </Body2>
      <Select
        onChange={(value) => {
          props.handleSetReason(value);
        }}
        value={props.reason}
        defaultValue='Other'
        fullWidth
      >
        {[
          { value: 'other', lable: 'Other' },
          { value: 'vacation', lable: 'Vacation' },
          { value: 'sick', lable: 'Sick' },
          { value: 'holiday', lable: 'Holiday' },
          { value: 'regular', lable: 'Regular' },
        ].map((reason, i) => (
          <MenuItem key={i} value={reason.value}>{reason.lable}</MenuItem>
        ))}
      </Select>
    </Grid>
  );
};
