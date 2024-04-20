import React from 'react';
import {
  Body2,
  Box,
} from '@flyksoft/design';

interface IEmailInfoDisplayerProps {
  From: string;
  Subject: string;
  receiver: string;
  bookingInfo?: string;
  cancellationPolicy?: string;
  outAddress?: string;
  comment?: string;
}

export const EmailInfoDisplayer: React.FC<IEmailInfoDisplayerProps> = (props) => {
  return (
    <Box mt={4} sx={{
      borderTop: '10px solid #E0DDEE !important',
      border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
      borderRadius: (theme: any) => theme.spacing(1.5),
      boxShadow: (theme: any) => theme.shadows[11],
      backgroundColor: 'white',
    }} p={2}>
      <Body2 fontWeight={500} fontSize={14}>
        From: {props.From}
      </Body2>
      <Body2 mt={1} fontWeight={500} fontSize={14}>
        Subject:{props.Subject}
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
          Hi {props.receiver},
        </Body2>
        <Body2 mt={2}>
          You have been added to the waitlist at test:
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
            Manicure
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={16}>
            with Anyone
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={16}>
            Requested date(s):
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={16}>
            Tuesday, March 19 (Morning)
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={16}>
            Wednesday, March 20 (Anytime)
          </Body2>
        </Box>
        <Body2 mt={3} fontWeight={600} fontSize={15}>
          We'll get in touch when an opening becomes available.
        </Body2>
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