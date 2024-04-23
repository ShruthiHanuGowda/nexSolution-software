import { useState } from 'react';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { MessageIconSvg } from '@flyksoft/icons/svg';
import { EmailSuccessRenewalDrawer } from '../EmailSuccessRenewalDrawer/EmailSuccessRenewalDrawer';
interface ISendProps {
  TextMessageClick: () => void;
  EmailMessageClick: () => void;
  InternalClick: () => void;
}

export const SuccessfulSend: React.FC<ISendProps> = (props) => {
  const theme = useTheme();
  const [emailWithReceipt, setEmailWithReceipt] = useState(false);
  const [successfilSend, setSuccessfulSend] = useState(false);
  return (
    <Grid mt={2} item sx={{
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: '700px',
      [theme.breakpoints.down('sm')]: {
        width: 'auto',
      },
      display: 'flex',
      flexDirection: 'column'
    }}
      p={3}>
      <Body2>
        Send:
      </Body2>
      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box mt={3} sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          display: 'flex',
          flexDirection: 'row',
          padding: '1rem',
          flex: 'auto',
          cursor: 'pointer'
        }} mb={2}>
          <MessageIconSvg />
          <Body2 ml={2} onClick={() => setSuccessfulSend(true)}>
            Email to customer about successful renewal
          </Body2>
        </Box>
      </Box>
      <EmailSuccessRenewalDrawer
        open={successfilSend}
        onClose={() => setSuccessfulSend(false)}
      />
    </Grid>
  )
}