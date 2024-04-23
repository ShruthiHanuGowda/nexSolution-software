import { useState } from 'react';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { MessageIconSvg, MessageCloudIconSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import { GetPermissionModal } from '@flyksoft/modules/Components';
import { TextButtonWithDropMenu } from '@flyksoft/modules/Components/TextButtonWithDropMenu/TextButtonWithDropMenu';


interface ISendProps {
  TextMessageClick: () => void;
  EmailMessageClick: () => void;
  InternalClick: () => void;
}

export const Send: React.FC<ISendProps> = (props) => {
  const theme = useTheme();
  const [permModalOpen, setPermModalOpen] = useState(false);
  const [sendForOnlineBooking, setSendForOnlineBooking] = useState(false);
  const [sendForEmployee, setSendForEmployee] = useState(false);
  const [sendForEmployeeText, setSendForEmployeeText] = useState(false)
  const DropMenueItems = [
    {
      lable: 'Delete',
      onClick: () => setPermModalOpen(true),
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
        Send for all bookings:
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
          <Body2 ml={2} onClick={() => props.EmailMessageClick()}>
            Email to customer with appointment info
          </Body2>
        </Box>
        <Box sx={{ width: '2rem' }}>
          &nbsp;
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
          <MessageCloudIconSvg />
          <Body2 ml={2} onClick={() => props.TextMessageClick()}>
            Text message to customer with appointment info
          </Body2>
        </Box>
        <Box mt={-1} ml={1}>
          <DropMenue items={DropMenueItems} />
        </Box>
      </Box>
      <Body2 fontWeight={500}>
        Send for online bookings only:
      </Body2>
      <Box mt={2}>
        {
          sendForOnlineBooking ?
            <TextButtonWithDropMenu
              items={DropMenueItems}
              onClick={() => props.InternalClick()}
              Icon={<MessageIconSvg />}
              text={'Internal notification to specific email address'}
            /> :
            <ClickText ClickIcon={<AddSquare />} text='Add message' onClick={() => setSendForOnlineBooking(true)} />
        }
      </Box>
      <Body2 mt={3}>
        Send for employee-made bookings only:
      </Body2>
      <Box mt={2}>
        {
          sendForEmployee ?
            <TextButtonWithDropMenu
              items={DropMenueItems}
              onClick={() => props.InternalClick()}
              Icon={<MessageIconSvg />}
              text={'Internal notification to specific email address'}
            /> :
            <ClickText ClickIcon={<AddSquare />} text='Add Email' onClick={() => setSendForEmployee(true)} />
        }

        {
          sendForEmployeeText ?
            <Box mt={2}>
              <TextButtonWithDropMenu
                items={DropMenueItems}
                onClick={() => console.log('')}
                Icon={<MessageCloudIconSvg />}
                text={'Internal notification to specific text message'}
              />
            </Box> :
            <Box mt={2}>
              <ClickText ClickIcon={<AddSquare />} text='Add Text' onClick={() => setSendForEmployeeText(true)} />
            </Box>
        }

      </Box>
      <GetPermissionModal
        onCancelation={() => setPermModalOpen(false)}
        onClose={() => setPermModalOpen(false)}
        permButtonText='Confirm'
        title='Remove Message?'
        onPermission={() => setPermModalOpen(false)}
        open={permModalOpen}
        subtitle='Are you sure you want to remove this message?'
      />
    </Grid>
  )

}