import { useState } from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import {
  Grid
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const SignatureOption = () => {
  const theme = useTheme();
  const [askForSignature, setAskForSignature] = useState<boolean>(false);

  return (
    <Grid
      item
      p={2}
      mb={2}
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
          Signature Options
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          When enabled, customers will be asked for a signature during check out
          at a front desk display.
        </Body2>
      </Grid>
      <Grid container direction="column">
        <Grid item mt={3}>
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
                checked={askForSignature}
                onChange={() => setAskForSignature(!askForSignature)}
              />
            }
            label='Ask customers for a signature'
          />
        </Grid>
      </Grid>
    </Grid>
  )
} 