import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const PFTime = () => {
  const theme = useTheme();
  const [enableProcessing, setEnableProcessing] = useState<boolean>(false);
  return (
    <Grid
      item
      p={2}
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
      <Grid mt={2} container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Processing & Finishing Time
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Processing time is typically used in hair salons for color processing. It
          represents time where the client is occupied but the service provider can
          be booked for other services at the same time. It is usually followed by
          "Finishing Time" at the end of the service.
        </Body2>
      </Grid>
      <Grid
        mt={2}
        item
        sx={{ display: 'flex', justifyContent: "flex-start", flexDirection: 'column' }}>
        <FormControlLabel
          sx={{
            marginTop: ' .5rem',
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={true}
              sx={{ mr: 2 }}
              size='medium'
              checked={enableProcessing}
              onChange={() => setEnableProcessing(!enableProcessing)}
            />
          }
          label='Enable processing and finishing time'
        />
      </Grid>
    </Grid>
  )
}