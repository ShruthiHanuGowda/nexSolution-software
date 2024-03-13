import { useState } from 'react';
import { Body2 } from "@flyksoft/design/components";
import { Grid } from "@flyksoft/design/components";
import { Select } from "@flyksoft/design/components";
import MenuItem from '@mui/material/MenuItem';
import { Box } from '@flyksoft/design/components';
export const NotScheduleSelect = () => {
  const [reason, setReason] = useState<string>('');
  return (
    <Grid item mb={2} lg={12} sx={{ width: '100%' }}>
      <Box mr={15}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: 13,
          }}
          mb={1}
        >
          Branch Type
        </Body2>
        <Select
          onChange={(value) => {
            setReason(value);
          }}
          defaultValue='Spa'
          fullWidth
        >
          {[
            { value: 'Other', lable: 'Other' },
            { value: 'Closed', lable: 'Closed' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Box>

    </Grid>
  )
}