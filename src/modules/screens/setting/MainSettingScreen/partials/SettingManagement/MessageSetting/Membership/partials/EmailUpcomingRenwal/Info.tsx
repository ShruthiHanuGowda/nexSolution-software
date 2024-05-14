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
      <Body2 fontWeight={600} mt={4} ml={4}>
        Your membership will renew soon!
      </Body2>
      <Box mx={4}>
        <Body2 mt={3}>
          Hi Marchella,
        </Body2>
        <Body2 mt={3}>
          Just a friendly reminder that your membership will renew soon and
          your card will be charged. Here are the details:
        </Body2>
        <Box mt={2} sx={{
          backgroundColor: '#E0DDEE',
          textAlign: 'start',
          fontSize: '20px',
          fontWeight: '600'
        }} p={2}>

          <Typography mt={1}>
            <span style={{ fontWeight: 600 }}>
              Membership:
            </span>
            Monthly Nails
          </Typography>
          <Typography mt={1}>
            <span style={{ fontWeight: 600 }}>
              Credit Card:
            </span>
            Visa ending in 4242
          </Typography>
          <Typography mt={1}>
            <span style={{ fontWeight: 600 }}>
              Renewal Date:
            </span>
            Wednesday, March 20
          </Typography>
          <Typography my={1}>
            <span style={{ fontWeight: 600 }}>
              Amount:
            </span>
            AED 100.00
          </Typography>
        </Box>
        <Typography mt={2}>
          You can manage your membership anytime
          <span style={{ marginLeft: '4px', color: '#5546A0', width: 'fit-content', borderBottom: '1px solid #5546A0', fontWeight: 600 }}>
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