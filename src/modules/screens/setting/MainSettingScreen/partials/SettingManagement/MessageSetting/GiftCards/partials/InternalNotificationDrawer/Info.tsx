import {
  Body2,
  Box,
  Typography,
} from '@flyksoft/design';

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
        fontWeight: '600',
        borderRadius: '5px'
      }} p={2}>
        Test
      </Box>
      <Body2 fontWeight={600} mt={4} ml={4}>
        Hi,
      </Body2>
      <Box mx={4}>
        <Typography mt={2}>
          John Smith bought an online gift card for Ashley Moore.
        </Typography>
        <Box mt={2} sx={{
          backgroundColor: '#E0DDEE',
          textAlign: 'start',
          fontSize: '20px',
          fontWeight: '600',
          borderRadius: '5px'
        }} p={2}>
          <Typography>
            <span style={{ fontWeight: 600 }}>Gift card number:</span> ABC123
          </Typography>
          <Typography mt={2}>
            <span style={{ fontWeight: 600 }}>Gift card value:</span> AED50.00
          </Typography>
        </Box>
        <Body2 mt={2}>
          Please log in to your Flyksoft account to view this gift card.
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
    </Box >
  )
}