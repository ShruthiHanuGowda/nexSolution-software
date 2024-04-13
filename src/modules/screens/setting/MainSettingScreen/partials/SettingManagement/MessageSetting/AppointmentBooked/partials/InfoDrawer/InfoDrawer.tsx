import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg';

export const InfoDrawer: FunctionComponent<{ open: boolean, onClose: () => void }> = (
  props
) => {
  const [sendForAppointment, setSendForAppointment] = useState(false);
  const [sendForBooked, setSendForBooked] = useState(false);
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'scroll',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>Email to customer with appointment info</Subtitle2>
        </Box>
      </Box>
      <Box>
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
              checked={sendForAppointment}
              onChange={() => setSendForAppointment(!sendForAppointment)}
            />
          }
          label='Send for appointments booked online (always required)'
        />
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
              checked={sendForBooked}
              onChange={() => setSendForBooked(!sendForBooked)}
            />
          }
          label='Send for appointments booked by a employee member'
        />
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mt={4}
      >
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[400]} !important`,
            color: 'black !important',
            p: 0.3,
            py: .5,
            pl: 2,
            pr: 2,
            fontSize: '16px !important',
          }}
          variant='outlined'
          size='small'
          startIcon={<EditSvg />}
          onClick={() => { }}
        >
          Customize
        </Button>
        <Body2 fontSize={16} fontWeight={600} sx={{
          color: '#5546A0',
          borderBottom: '1px solid #5546A0'
        }}>
          Send a test
        </Body2>
      </Box>
      <Box mt={4} sx={{
        borderTop: '10px solid #E0DDEE !important',
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme: any) => theme.spacing(1.5),
        boxShadow: (theme: any) => theme.shadows[11],
        backgroundColor: 'white',
      }} p={2}>
        <Body2 fontWeight={500} fontSize={14}>
          From: test reminders@flyksoft.com
        </Body2>
        <Body2 mt={1} fontWeight={500} fontSize={14}>
          Subject: Your Booking Information
        </Body2>
        <Box mt={2} sx={{
          height: '.1rem', backgroundColor: '#C0C0C0'
        }}></Box>
        <Box mt={2} sx={{
          backgroundColor: '#E0DDEE',
          textAlign: 'center',
          fontSize: '20px',
          fontWeight: '600'
        }} p={2}>
          Test
        </Box>
        <Box mx={4}>
          <Body2 mt={2}>
            Hi Marchella,
          </Body2>
          <Body2 mt={2}>
            You're all set! Here is your booking information for test:
          </Body2>
          <Box mt={2} sx={{
            backgroundColor: '#E0DDEE',
            textAlign: 'start',
            fontSize: '20px',
            fontWeight: '600',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end'
          }} p={2}>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              On Friday, March 15
            </Body2>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              Manicure
            </Body2>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              at 4:30 PM
            </Body2>
          </Box>
          <Body2 mt={3} fontWeight={600} fontSize={15}>
            Cancellation policy:
          </Body2>
          <Box mt={2} sx={{
            backgroundColor: '#E0DDEE',
            textAlign: 'start',
            fontSize: '20px',
            fontWeight: '600',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end'
          }} p={2}>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              For appointments canceled or rescheduled within 24
            </Body2>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              hours we charge 50% of the service total.
            </Body2>
          </Box>
          <Body2 mt={3} fontWeight={600} fontSize={15}>
            Our address is:
          </Body2>
          <Box mt={2} sx={{
            backgroundColor: '#E0DDEE',
            textAlign: 'start',
            fontSize: '20px',
            fontWeight: '600',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end'
          }} p={2}>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              Qatar
            </Body2>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              Sheikh Mohammed bin Rashid Blvd
            </Body2>
            <Body2 mt={1} fontWeight={500} fontSize={16}>
              Dubai
            </Body2>
          </Box>
          <Box mt={2} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <Body2 sx={{
              color: '#5546A0',
              fontWeight: '500',
              fontSize: '15px',
              borderBottom: '1px solid #5546A0',
            }}>
              Click here
            </Body2>
            <Body2 fontWeight={600} fontSize={16}>
              if you need to cancel or reschedule.
            </Body2>
          </Box>
          <Body2 mt={2} fontWeight={600} fontSize={16}>
            Thanks, Test.
          </Body2>
          <Box mt={2} sx={{
            height: '.1rem', backgroundColor: '#C0C0C0'
          }}></Box>
          <Box mt={2} sx={{
            textAlign: 'center', color: '#5546A0'
          }}>
            <Body2 fontSize={16} fontWeight={600}>
              Powered by
            </Body2>
            <Body2 mt={2} fontSize={16} fontWeight={600}>
              Logo
            </Body2>
          </Box>
        </Box>
      </Box>
    </Box >
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '560px', xs: '100%' },
              overflow: 'scroll',
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
