import { useState } from 'react';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { MessageIconSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import { EmailUpcomingRenewal } from '../EmailUpcomingRenwal/EmailUpcomingRenewal';

interface ISendProps {
  TextMessageClick: () => void;
  EmailMessageClick: () => void;
  InternalClick: () => void;
}

export const RenewalSend: React.FC<ISendProps> = (props) => {
  const theme = useTheme();
  const [emailRenewalDetails, setEmailRenewalDetails] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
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
      <Body2 fontSize={16} fontWeight={500}>
        Send:
      </Body2>
      <Box mt={2}>
        {
          showMessage ?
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
                <Body2 ml={2} onClick={() => setEmailRenewalDetails(true)}>
                  Email to customer about upcoming renewal
                </Body2>
              </Box>
            </Box> :
            <ClickText ClickIcon={<AddSquare />} text='Add message' onClick={() => setShowMessage(true)} />
        }
      </Box>
      <EmailUpcomingRenewal
        open={emailRenewalDetails}
        onClose={() => setEmailRenewalDetails(false)}
      />
    </Grid>
  )
}