import { useState, useRef } from 'react';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import { TextButtonWithDropMenu } from '@flyksoft/modules/Components/TextButtonWithDropMenu/TextButtonWithDropMenu';
import { MenuGrouped } from '@flyksoft/modules/Components/MenuGrouped/MenuGrouped';
import { MessageIconSvg } from '@flyksoft/icons/svg';

interface ISendCheckInProps {
  EmailClick: () => void;
  TextMessageClick: () => void;
}

interface ISendKind {
  value: string;
  disabled: boolean;
  onClick: () => void;
}

export const SendCheckIn: React.FC<ISendCheckInProps> = (props) => {
  const theme = useTheme();
  const [sendKind, setSendKind] = useState([
    {
      value: 'Text message to customer to check-in as waiting',
      disabled: false,
      onClick: () => props.TextMessageClick(),
    },
    {
      value: 'Email to customer to check-in as waiting',
      disabled: false,
      onClick: () => props.EmailClick(),
    },
  ]);
  const [chosenkinds, setChosenKind] = useState<ISendKind[]>([])
  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef(null);

  const sendKindClickHandler = (value) => {
    setShowFilter(false);
    const sendKindItem = sendKind.find((item) => item.value === value);
    setSendKind((prevState) => prevState.filter((val) => val.value !== value));
    setChosenKind((prevState) => ([...prevState, sendKindItem]))
  };

  const sendKindDeleteHandler = (value) => {
    const sendKindItem = chosenkinds.find((item) => item.value === value)
    setChosenKind((prevState) => prevState.filter((val) => val.value !== value));
    setSendKind((prevState) => [...prevState, sendKindItem]);
  };

  const DropMenueItems = [
    {
      lable: 'Delete',
      onClick: (value) => sendKindDeleteHandler(value.text),
    },
  ];
  return (
    <Grid ref={boxRef} mt={2} item sx={{
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: '700px',
      [theme.breakpoints.down('sm')]: {
        width: 'auto',
      },
      display: 'flex',
      flexDirection: 'column',
    }}
      p={2}>
      <Body2 fontWeight={500} fontSize={16}>
        Send:
      </Body2>
      <Box mt={2}>
        {chosenkinds.map((chosen) => (
          <TextButtonWithDropMenu
            items={DropMenueItems}
            text={chosen.value}
            onClick={() => chosen.onClick()}
            Icon={<MessageIconSvg />}
          />
        ))}
        <ClickText ClickIcon={<AddSquare />} onClick={() => setShowFilter(true)} text='Add message' />
      </Box>
      {showFilter && <MenuGrouped
        handleClose={() => setShowFilter(false)}
        value={"filterValue"}
        boxRef={boxRef}
        handleClick={(value) => {
          sendKindClickHandler(value)
        }
        }
        items={sendKind}
      />}
    </Grid>
  )
}