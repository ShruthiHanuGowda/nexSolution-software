import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';
import { useTheme } from '@mui/system';
import {
  InputText,
  Button,
} from '@flyksoft/design/components';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { DocumentUpload } from '@flyksoft/icons/svg';
import { useNavigate } from 'react-router';
import { ROUTES } from '@flyksoft/routes/router';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { GetServiceTier } from './partials/getServiceTier/getServiceTier';
import { GetDiscoverTier } from './partials/getDiscountTier/getDiscoverTier';
export const PointSetting = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [getService, setGetService] = useState(false);
  const [getDiscount, setGetDiscount] = useState(false);
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '700px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={20}
      ml={3}
    >
      <Grid item justifyContent='space-between' alignItems='center'>
        <Body2 mb={3} fontWeight={600} fontSize={20}>
          Point setting
        </Body2>
      </Grid>
      <Grid mb={3} item>
        <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
          Use points to book services or get more discounts.
        </Body2>
      </Grid>
      <Grid mb={2} item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
          }}
          fontWeight={500}
          fontSize={13}
          mb={1}
        >
          Description
        </Body2>
        <InputText
          onChange={(e) => console.log(e.target.value)}
          size='small'
          placeholder='Enter the description'
        />
      </Grid>
      <SwitchWithSubtitle
        checked={getService}
        onChange={() => setGetService(!getService)}
        label="Use for get service"
        subtitle='Determine the points required to get the free service.'
      />
      {getService &&
        <GetServiceTier />
      }
      <SwitchWithSubtitle
        checked={getDiscount}
        onChange={() => setGetDiscount(!getDiscount)}
        label="Use for get discount"
        subtitle='Choose the amount of discount and points to be used.'
      />
      {getDiscount &&
        <GetDiscoverTier />
      }
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => console.log(false)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => console.log('sdf')}
        >
          Next
        </Button>
      </Box>
    </Grid>
  )
}