import {
  Body2,
  Box,
} from '@flyksoft/design';
import BlackGiftCardImg from '../../../../../../../../../../../public/BlackGiftCard.png'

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
      <Box>

        <Body2 fontSize={16} fontWeight={600} mt={4} ml={4}>
          John sent you a gift card
        </Body2>
        <Box mx={4}>
          <Body2 fontSize={15} mt={2}>
            Hi Marchella,
          </Body2>
          <Body2 fontSize={15} my={2} mb={4}>
            John just sent you a AED 50.00 gift card to use at test.
          </Body2>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <img src={BlackGiftCardImg} alt='this is an image' />
        </Box>
        <Box sx={{ width: '100%', textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
          <Box mt={2} sx={{
            backgroundColor: '#E0DDEE',
            textAlign: 'center',
            fontSize: '20px',
            fontWeight: '600',
            width: '300px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }} p={2}>
            <Body2 my={2} fontSize={24} fontWeight={600}>
              AED 50.00 Gift Card
            </Body2>
            <Body2>
              For
            </Body2>
            <Body2 fontWeight={600} mb={3}>
              Marchella
            </Body2>
            <Body2>
              From
            </Body2>
            <Body2 fontWeight={600} mb={3}>
              John
            </Body2>
            <Body2>
              Gift card Number
            </Body2>
            <Body2 fontWeight={600} mb={3}>
              Nd908997
            </Body2>
            <Body2 fontWeight={600} my={2}>
              Happy Birthday!
            </Body2>
          </Box>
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
  )
}