import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/material';
import {
  Body2,
  FormControlLabel,
  MenuItem,
  Select,
  Switch,
} from '@flyksoft/design';

export const Notificaitons = () => {
  const theme = useTheme();
  return (
    <Grid
      item
      p={5}
      mb={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '650px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={2}
    >
      <Body2 mb={3} fontSize={20} fontWeight={600}>
        Send SMS when:
      </Body2>
      <FormControlLabel
        sx={{
          alignItems: 'center',
          '& .MuiTypography-root': {
            fontSize: '16px',
            fontWeight: 500,
          },
          marginBottom: 1
        }}
        control={<Switch sx={{ mr: 3 }} size='medium' />}
        label='Online booking are created, changed, or removed'
      />
      <FormControlLabel
        sx={{
          alignItems: 'center',
          '& .MuiTypography-root': {
            fontSize: '16px',
            fontWeight: 500,
          },
        }}
        control={<Switch sx={{ mr: 3 }} size='medium' />}
        label='Other booking are created, changed, or removed'
      />
      <Body2 mt={3} mb={3} fontSize={20} fontWeight={600}>
        Send email when:
      </Body2>
      <FormControlLabel
        sx={{
          alignItems: 'center',
          '& .MuiTypography-root': {
            fontSize: '16px',
            fontWeight: 500,
          },
        }}
        control={<Switch sx={{ mr: 3 }} size='medium' />}
        label='Online booking are created'
      />
      <Body2 my={3} fontSize={20} fontWeight={600}>
        Send mobile app notification when:
      </Body2>
      <FormControlLabel
        sx={{
          alignItems: 'center',
          '& .MuiTypography-root': {
            fontSize: '16px',
            fontWeight: 500,
          },
        }}
        control={<Switch sx={{ mr: 3 }} size='medium' />}
        label='New message is received'
      />
    </Grid>
  )
}