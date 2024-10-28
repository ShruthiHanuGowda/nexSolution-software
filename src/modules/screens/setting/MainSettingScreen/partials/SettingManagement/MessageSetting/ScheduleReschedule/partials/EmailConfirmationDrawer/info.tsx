import {
  Body2,
  Box,
  Button,
} from '@flyksoft/design';
import { FC } from 'react';

export const Info: FC<{ textMessage: string | undefined; }> = ({ textMessage }) => {
  return (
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
        <Body2 mt={2} fontWeight={500} fontSize={16}>
          Please confirm your appointment
        </Body2>
        <Body2 mt={2}>
          Hi Marchella,
        </Body2>
        <Body2 mt={2}>
          Please confirm your appointment at test.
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
            (option1,option2)
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={16}>
            at 4:30 PM
          </Body2>
        </Box>
        <Box my={4} sx={{ textAlign: 'center' }}>
          <Body2 mb={2} fontSize={15} >
            Please click the button below to confirm your appointment:
          </Body2>
          <Button
            size='small'
            variant='contained'
          >
            Confirm appointment
          </Button>
        </Box>
        {textMessage &&
          <Box my={4} >
            <Body2 mb={2} fontSize={15} dangerouslySetInnerHTML={{ __html: textMessage }}>

            </Body2>
          </Box>
        }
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
          <Body2 mt={1} fontWeight={400} fontSize={16}>
            For appointments canceled or rescheduled within 24
          </Body2>
          <Body2 mt={1} fontWeight={400} fontSize={16}>
            hours we charge 50% of the service total.
          </Body2>
        </Box>
        <Box mt={2} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <Body2 sx={{
            color: '#5546A0',
            fontWeight: '500',
            fontSize: '15px',
            borderBottom: '1px solid #5546A0',
            marginRight: '3px'
          }}>
            Click here
          </Body2>
          <Body2 fontWeight={400} fontSize={16}>
            if you need to cancel or reschedule.
          </Body2>
        </Box>
        <Body2 mt={3} fontWeight={600} fontSize={16}>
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
  )
}