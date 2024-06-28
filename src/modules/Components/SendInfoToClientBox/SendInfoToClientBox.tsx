import {
  Body2,
  Box,
  Grid,
} from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { MenuGrouped } from '@flyksoft/modules/Components/MenuGrouped/MenuGrouped';
import { TextButtonWithDropMenu } from '@flyksoft/modules/Components/TextButtonWithDropMenu/TextButtonWithDropMenu';
import { useTheme } from '@mui/system';
import { useRef, useState } from 'react';

interface ISendOption {
  value: string;
  disabled: boolean;
  onClick: () => void;
  Icon?: React.ReactNode;
}

interface ISendKind {
  value: string;
  disabled: boolean;
  sendOption: ISendOption[];
  sendOptionClickHandler: (value: string) => void;
  sendOptionDeleteHandler: (value: string) => void;
  sendOptionReminderMoveHandler: (value: string) => void;
  chosenOptions: ISendOption[];
}

export const SendInfoToClientBox: React.FC<ISendKind> = (props) => {
  const theme = useTheme();

  const [showFilter, setShowFilter] = useState(false);
  const boxRef = useRef(null);
  const [move, setmove] = useState({})
  const DropMenueItems = [
    {
      lable: 'Delete',
      onClick: (value) => props.sendOptionDeleteHandler(value.text),
    },
    {
      lable: 'Move',
      onClick: (value) => props.sendOptionReminderMoveHandler(value.text),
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
        {props.chosenOptions.map((chosen) => (
          <TextButtonWithDropMenu
            items={DropMenueItems}
            text={chosen.value}
            onClick={() => chosen.onClick()}
            Icon={chosen.Icon}
          />
        ))}
        <ClickText
          ClickIcon={<AddSquare />}
          onClick={() => setShowFilter(true)}
          text='Add message'
        />
      </Box>
      {(showFilter && props.sendOption.length) ?
        <MenuGrouped
          handleClose={() => setShowFilter(false)}
          value={"filterValue"}
          boxRef={boxRef}
          handleClick={(value) => {
            props.sendOptionClickHandler(value)
          }
          }
          items={props.sendOption}
        />
        : null}
    </Grid>
  )
}