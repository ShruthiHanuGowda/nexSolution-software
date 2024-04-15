import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const BufferTime = () => {
  const theme = useTheme();
  const [enableBuffer, setEnableBuffer] = useState<boolean>(false);
  const [showBufferTime, setShowBufferTime] = useState<boolean>(false);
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
          Buffer Time
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          When enabled, additional buffer time can be added before or after
          services. This is useful for preparation or cleanup time and allows you
          to block the service provider for a longer period of time without changing
          the duration of the service itself.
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
              checked={enableBuffer}
              onChange={() => setEnableBuffer(!enableBuffer)}
            />
          }
          label='Enable buffer time'
        />
        {enableBuffer && <FormControlLabel
          sx={{
            marginTop: '.5rem',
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
              checked={showBufferTime}
              onChange={() => setShowBufferTime(!showBufferTime)}
            />
          }
          label='Show buffer time on the calendar'
        />}
      </Grid>
    </Grid>
  )
}