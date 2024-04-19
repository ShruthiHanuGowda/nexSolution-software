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
import { TextButtonWithDropMenu } from '@flyksoft/modules/Components/TextButtonWithDropMenu/TextButtonWithDropMenu';
import { GetPermissionModal } from '@flyksoft/modules/Components';

interface ISendProps {
  InternalNotifClick: () => void;
}

export const SendWithOptions: React.FC<ISendProps> = (props) => {
  const theme = useTheme();
  const [permModalOpen, setPermModalOpen] = useState(false);
  const [internalActivated, setIntervalActivated] = useState(false);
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
        Send:
      </Body2>
      <Box mt={2}>
        {internalActivated ?
          <TextButtonWithDropMenu
            items={DropMenueItems}
            onClick={() => props.InternalNotifClick()}
            Icon={<MessageIconSvg />}
            text={'Internal notification to specific email address'}
          /> :
          <ClickText ClickIcon={<AddSquare />} text='Add message' onClick={() => setIntervalActivated(true)} />
        }
      </Box>
      <GetPermissionModal
        onCancelation={() => setPermModalOpen(false)}
        onClose={() => setPermModalOpen(false)}
        permButtonText='Confirm'
        title='Remove Internal Notification?'
        onPermission={() => setPermModalOpen(false)}
        open={permModalOpen}
        subtitle='Are you sure you want to remove this?'
      />
    </Grid>
  )

}