import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Box } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { useNavigate } from 'react-router-dom';
export const ServiceResources = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
      spacing={2}
    >
      <Body2 fontWeight={600} fontSize={15} sx={{ lineHeight: '25px' }} mb={2}>
        If this service requires resources. You can add resource requirements
        here.
      </Body2>
      <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
        <AddSquare
          style={{ cursor: 'pointer' }}
          onClick={() => console.log('ads')}
        />{' '}
        <Body2
          alignItems='center'
          justifyContent='center'
          display='flex'
          fontSize={15}
          fontWeight={500}
          sx={{
            ml: 1,
            color: (theme: any) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          onClick={() => navigate('req')}
        >
          Add resource requirment
        </Body2>
      </Box>
    </Grid>
  );
};
