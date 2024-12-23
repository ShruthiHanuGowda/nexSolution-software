import {
  Body2,
  Box,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/index';
import { Link } from 'react-router-dom';

export const Info = () => {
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
      <Body2 fontWeight={600} mt={2} ml={4}>
        Your recent visit
      </Body2>
      <Box mx={4}>
        <Body2 mt={2}>
          Hi Marchella,
        </Body2>
        <Body2 mt={2}>
          Thank you for visiting test!
        </Body2>
        <Body2 mt={2}>
          You can view your receipts <Link to={ROUTES.SETTING_TIME_CLOCK_TABLE.main.href}>here</Link>
        </Body2>
        <Body2 mt={2} fontWeight={600} fontSize={16}>
          Thanks, Test.
        </Body2>
      </Box>
    </Box>
  )
}