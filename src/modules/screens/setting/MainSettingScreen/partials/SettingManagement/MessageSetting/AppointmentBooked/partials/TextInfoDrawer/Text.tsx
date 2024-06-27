import {
  Box,
} from '@flyksoft/design';
import { Message } from '@flyksoft/modules/Components/Message/Message';

import { FC } from 'react';

export const Text: FC<{ textMessage: string | undefined }> = ({ textMessage }) => {
  return (
    <Box mt={3} sx={{
      border: '1px solid #C0C0C0',
      borderRadius: '15px',
      textAlign: 'end',
      minHeight: '300px'
    }} p={10} pt={3} pl={5}>
      <Message
        text={`You re all set! You have an appointment at test today, March 16 at 10:45 AM <br/><br/> ${textMessage && textMessage + '<br/> <br/> '} Click here to reschedule or cancel: https://flyksoft.com/vr549`}
      />
    </Box>
  )
}