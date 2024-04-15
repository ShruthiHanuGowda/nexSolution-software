import React from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import {
  Select,
  MenuItem,
  Grid
} from '@flyksoft/design/components';
import { FormLabel } from '@mui/material';

export const EmployeeAssignment: React.FC<SwitchInfoChangerPropType> = () => {
  const theme = useTheme();

  return (
    <Grid
      item
      p={2}
      mb={4}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Anyone & Male/Female employee assignments
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Select how employee are assigned to appointments when customers
          choose "Anyone" or "Male Only"/"Female Only" when booking online.
        </Body2>
      </Grid>
      <Grid mt={3}>
        <FormLabel sx={{ marginBottom: '1rem', marginTop: '.4rem', color: 'black', fontWeight: 500, fontSize: '14px' }}>Assign employee</FormLabel>
        <Select sx={{
          marginTop: '.4rem'
        }} value='Randomly' fullWidth>
          {[
            { value: 'Randomly', lable: 'Randomly' },
            { value: 'Based on order in Settings - employee', lable: 'Based on order in Settings - employee' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
    </Grid>
  )
} 