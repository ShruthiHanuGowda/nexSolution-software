import { useState } from 'react'
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const SingleEmployee = () => {
  const theme = useTheme();
  const [allowSingleEmployee, setAllowSingleEmployee] = useState<boolean>(false);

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
          <FormControlLabel
            sx={{
              marginTop: ' .5rem',
              '& .MuiTypography-root': {
                fontSize: '20px',
                fontWeight: 600,
              },
            }}
            control={
              <Switch
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                checked={allowSingleEmployee}
                onChange={() => setAllowSingleEmployee(!allowSingleEmployee)}
              />
            }
            label='Only allow single employee'
          />
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          When enabled, this only allows multiple-service bookings with a single
          employee. Bookings where services are performed by different employee
          are not allowed through online booking.
        </Body2>
      </Grid>
    </Grid>
  )
} 