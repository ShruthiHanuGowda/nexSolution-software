import {
  Body2,
  Box,
} from '@flyksoft/design';

export const Message = () => {
  return (
    <Box sx={{
      backgroundColor: '#EAE8F4',
      borderRadius: '15px',
      textAlign: 'start',
      maxWidth: '300px',
      position: 'relative',
    }} p={2}>
      <Body2>
        You're all set! You have an appointment at test today, March 16 at 10:45 AM.

        Click here to reschedule or cancel: https://flyksoft.com/vr549
      </Body2>
      <Box
        sx={{
          backgroundColor: '#EAE8F4',
          width: '2rem ',
          height: '1.5rem ',
          position: 'absolute',
          rotate: '25deg',
          left: '-.3rem',
          bottom: '1rem',
          zIndex: '-1'
        }}>
      </Box>
    </Box>
  )
}