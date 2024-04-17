import { useState } from 'react';
import { Box } from '@mui/material';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Button } from '@flyksoft/design/components';
import { useTheme } from '@mui/material';
import { InputText } from '@flyksoft/design/components';

export const Password = () => {
  const theme = useTheme();
  const [change, setChange] = useState(false);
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
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Password
        </Body2>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[400]} !important`,
            color: 'black !important',
            p: 1,
            py: 1,
            pl: 2,
            pr: 2,
            fontSize: '16px !important',
          }}
          variant='outlined'
          size='small'
          onClick={() => setChange(true)}
        >
          Change
        </Button>
      </Grid>
      <Grid mt={2} item>
        {change ?
          <Box>
            <Body2 mb={1}>
              Current Password
            </Body2>
            <InputText size='small' placeholder='Enter Current Password' />
            <Body2 mt={2} mb={1}>
              New Password
            </Body2>
            <InputText size='small' placeholder='Enter New Password' />
            <Body2 mt={2} mb={1}>
              Confirm New Password
            </Body2>
            <InputText size='small' placeholder='Enter New Password' />
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => setChange(false)}>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => setChange(false)}
              >
                Change
              </Button>
            </Box>
          </Box>
          : <Body2 sx={{
            color: '#808080'
          }}>
            To change your password press the Change button
          </Body2>}
      </Grid>
    </Grid>
  )
}