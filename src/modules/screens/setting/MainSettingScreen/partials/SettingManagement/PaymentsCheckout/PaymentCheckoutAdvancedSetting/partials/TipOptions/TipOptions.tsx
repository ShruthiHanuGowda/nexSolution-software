import { useState } from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const TipOptions = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [askForTip, setAskForTip] = useState<boolean>(false);
  const [askForTipOnProduct, setAskForTipOnProduct] = useState<boolean>(false);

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
          Tip Options
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          When enabled, Customers will be asked for a tip during self check out and
          when checking out at a front desk display.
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
                checked={askForTip}
                onChange={() => setAskForTip(!askForTip)}
              />
            }
            label='Ask customers for tip'
          />
        </Grid>
        <Grid item mt={1}>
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
                checked={askForTipOnProduct}
                onChange={() => setAskForTipOnProduct(!askForTipOnProduct)}
              />
            }
            label='Ask Customers for tip on sales that only contain products'
          />
        </Grid>
      </Grid>
    </Grid>
  )
} 