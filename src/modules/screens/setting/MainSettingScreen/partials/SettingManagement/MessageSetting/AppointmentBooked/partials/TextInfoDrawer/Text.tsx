import { Message } from '@flyksoft/modules/Components/Message/Message';
import {
  Box,
} from '@flyksoft/design';

export const Text = () => {
  return (
    <Box mt={3} sx={{
      border: '1px solid #C0C0C0',
      borderRadius: '15px',
      textAlign: 'end',
      minHeight: '300px'
    }} p={10} pt={3} pl={5}>
      <Message />
    </Box>
  )
}