import {
  Box,
} from '@flyksoft/design';
import { Message } from '@flyksoft/modules/Components/Message/Message';

export const Info = () => {
  return (
    <Box mt={3} sx={{
      border: '1px solid #C0C0C0',
      borderRadius: '15px',
      textAlign: 'end',
      minHeight: '300px'
    }} p={10} pt={3} pl={5}>
      <Message text={"You have been added to the waitlist at test."} />
    </Box>
  )
}