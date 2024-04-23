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
        fontWeight: '600'
      }} p={2}>
        Test
      </Box>
      <Body2 fontWeight={600} mt={2} ml={4}>
        Receipt for your gift card
      </Body2>
      <Box mx={4}>
        <Body2 mt={3}>
          Hi Marchella,
        </Body2>
        <Body2 mt={3}>
          Thank you for purchasing a gift card from test!
        </Body2>
        <Typography mt={1}>
          You can view your receipt
          <span
            style={{
              marginLeft: '.3rem',
              color: '#5546A0',
              borderBottom: '1px solid #5546A0',
              width: 'fit-content',
              cursor: 'pointer',
            }} mt={2}>
            here
          </span>
        </Typography>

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
    </Box >
  )
}