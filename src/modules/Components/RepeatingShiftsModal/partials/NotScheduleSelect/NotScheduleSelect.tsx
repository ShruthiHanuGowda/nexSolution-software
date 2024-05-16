import React from 'react';
import MenuItem from '@mui/material/MenuItem';

import { Body2, Grid, Select } from '@flyksoft/design/components';

interface INotScheduleSelect {
  reason: string;
  handleSetReason: (value: string) => void;
}

export const NotScheduleSelect: React.FC<INotScheduleSelect> = (props) => {
  return (
    <Grid item mb={2} lg={5} xs={12} sx={{ width: '100%' }}>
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
          { value: 'closed', lable: 'Closed' },
        ].map((i) => (
          <MenuItem value={i.value}>{i.lable}</MenuItem>
        ))}
      </Select>
    </Grid>
  );
};
