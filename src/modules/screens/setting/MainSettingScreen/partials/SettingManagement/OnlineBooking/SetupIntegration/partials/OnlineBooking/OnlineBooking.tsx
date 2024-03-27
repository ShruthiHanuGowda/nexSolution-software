import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const OnlineBooking = () => {
  const theme = useTheme();
  const [bookingOne, setBookingOne] = useState<boolean>(false);
  const [bookingTwo, setBookingTwo] = useState<boolean>(false);

  return (
    <>
      <Grid
        item
        p={2}
        mb={5}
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
            Online Booking
          </Body2>
        </Grid>
        <Grid item mt={3}>
          <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
            Allow clients to book appointments online.
          </Body2>
        </Grid>
        <Grid mt={3} container direction="column">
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
                checked={bookingOne}
                onChange={() => setBookingOne(!bookingOne)}
              />
            }
            label='Beautiful Minds Salon'
          />
        </Grid>
        <Grid mt={2} item>
          <Body2 fontWeight={600} fontSize={16} sx={{
            color: '#808080'
          }}>
            Shareable booking link
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={15}>
            http://booking.flyksoft.com/1286beauty
          </Body2>
        </Grid>
        <Grid mt={3} container direction="column">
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
                checked={bookingTwo}
                onChange={() => setBookingTwo(!bookingTwo)}
              />
            }
            label='Beautiful Minds Salon Business Bay'
          />
        </Grid>
        <Grid mt={2} item>
          <Body2 fontWeight={600} fontSize={16} sx={{
            color: '#808080'
          }}>
            Shareable booking link
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={15}>
            http://booking.flyksoft.com/business3901
          </Body2>
        </Grid>
      </Grid>

      {bookingOne &&
        <Grid
          item
          p={2}
          mb={10}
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
        >
          <Grid container justifyContent='space-between' alignItems='center'>
            <Body2 fontWeight={600} fontSize={20}>
              Website Integration
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
              Integrate online-booking directly on your website as an overlay window
              that appears when people click any booking button or link, allowing them
              to book without leaving your website.
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontWeight={600} fontSize={20}>
              Step 1
            </Body2>
            <Body2 mt={2} sx={{ color: '#808080' }} fontSize={14} fontWeight={500}>
              Add this code to your website (copy & paste to HTML header):
            </Body2>
          </Grid>
          <Grid mt={2} item>
            <InputText multiline rows={3} size='small' placeholder='e.g. 20' />
          </Grid>
          <Grid mt={3} item>
            <Body2 fontWeight={600} fontSize={20}>
              Step 2
            </Body2>
            <Body2 sx={{ color: '#808080' }} fontSize={14} fontWeight={500} mt={2}>
              Use this link for any buttons or links that you would like to open in an
              overlay:
            </Body2>
            <Body2 mt={2} fontWeight={500} fontSize={15}>
              http://customers.flyksoft.com/gift-cards/897beauty
            </Body2>
          </Grid>
        </Grid>
      }
    </>

  )
} 