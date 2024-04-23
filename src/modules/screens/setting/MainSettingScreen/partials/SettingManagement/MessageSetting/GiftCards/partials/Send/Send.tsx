import { useState, useRef } from 'react';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { MessageIconSvg, MessageCloudIconSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import { TextButtonWithDropMenu } from '@flyksoft/modules/Components/TextButtonWithDropMenu/TextButtonWithDropMenu';
import { EmailGiftCardDrawer } from '../EmailGiftCardDrawer/EmailGiftCardDrawer';
import { EmailReceiptDrawer } from '../EmailReceiptDrawer/EmailReceiptDrawer';
import { InternalNotificationDrawer } from '../InternalNotificationDrawer/InternalNotificationDrawer';
interface ISendProps {
  TextMessageClick: () => void;
  EmailMessageClick: () => void;
  InternalClick: () => void;
}

interface ISendOption {
  value: string;
  disabled: boolean;
  onClick: () => void;
  Icon?: React.ReactNode;
}

export const Send: React.FC<ISendProps> = (props) => {
  const theme = useTheme();
  const [permModalOpen, setPermModalOpen] = useState(false);
  const [emailWithReceipt, setEmailWithReceipt] = useState(false);
  const [emailWithGiftCard, setEmailWithGiftCard] = useState(false);
  const [emailWithGiftCardDetail, setEmaailWithGiftCardDetail] = useState(false);
  const [showEmailTo, setShowEmailTo] = useState(false);
  const DropMenueItems = [
    {
      lable: 'Delete',
      onClick: () => setShowEmailTo(false),
    },
  ];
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
      <Body2 fontWeight={500} fontSize={16}>
        Send when purchased online:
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
          <Body2 ml={2} onClick={() => setEmailWithReceipt(true)}>
            Email with receipt to buyer
          </Body2>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          display: 'flex',
          flexDirection: 'row',
          padding: '1rem',
          flex: 'auto',
          cursor: 'pointer'
        }} mb={2}>
          <MessageIconSvg />
          <Body2 ml={2} onClick={() => setEmailWithGiftCard(true)}>
            Email with gift card details to recipient
          </Body2>
        </Box>
      </Box>
      <Box mt={2}>
        {
          showEmailTo ?
            <TextButtonWithDropMenu
              items={DropMenueItems}
              onClick={() => props.InternalClick()}
              Icon={<MessageIconSvg />}
              text={'Internal notification to specific email address'}
            /> :
            <ClickText ClickIcon={<AddSquare />} text='Add message' onClick={() => setShowEmailTo(true)} />
        }
      </Box>
      <Body2 my={3}>
        Send when digital gift card is sent by employee member:
      </Body2>
      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          display: 'flex',
          flexDirection: 'row',
          padding: '1rem',
          flex: 'auto',
          cursor: 'pointer'
        }} mb={2}>
          <MessageIconSvg />
          <Body2 ml={2} onClick={() => setEmailWithGiftCard(true)}>
            Email with gift card details to recipient
          </Body2>
        </Box>
      </Box>
      <EmailGiftCardDrawer
        open={emailWithGiftCard}
        onClose={() => setEmailWithGiftCard(false)}
      />
      <EmailReceiptDrawer
        open={emailWithReceipt}
        onClose={() => setEmailWithReceipt(false)}
      />
      <InternalNotificationDrawer
        open={true}
        onClose={() => console.log("false")}
      />
    </Grid>
  )
}