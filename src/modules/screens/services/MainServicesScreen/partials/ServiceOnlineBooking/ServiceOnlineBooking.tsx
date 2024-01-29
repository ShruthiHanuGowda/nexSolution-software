import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';

export const ServiceOnlineBooking = () => {
  const theme = useTheme();
  let { name } = useParams();

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>Online Booking</Body2>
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
          startIcon={<EditSvg />}
          onClick={() => console.log('hello')}
        >
          Edit
        </Button>
      </Grid>
      <Grid item mt={2.5}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[400],
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          Available in online booking
        </Body1>
        <Body2 fontSize={15} fontWeight={600}>
          On
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[400],
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          Direct Link
        </Body1>
        <Body2
          fontSize={15}
          fontWeight={600}
        >
          http://booking.Flyksoft.com/123456?serviced=14
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[400],
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          Require home address
        </Body1>
        <Body2 fontSize={15} fontWeight={600}>
          Off
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[400],
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          Require a credit card
        </Body1>
        <Body2 fontSize={15} fontWeight={600}>
          On
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body1
          sx={{
            color: (theme) => theme.palette.grey[400],
          }}
          fontSize={16}
          mb={0.5}
          fontWeight={600}
        >
          Require payment at the time of booking
        </Body1>
        <Body2 fontSize={15} fontWeight={600}>
          No
        </Body2>
      </Grid>
    </Grid>
  );
};
