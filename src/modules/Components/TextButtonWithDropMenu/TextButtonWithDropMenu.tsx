import {
  Body2,
  Box,
} from '@flyksoft/design/components';
import { DropMenue } from '@flyksoft/modules/Components';
import React from 'react';

interface IDropMenue {
  lable: string;
  onClick: () => void;
  icon?: React.ReactNode;
}

interface ITextButtonWithDropMenu {
  items: IDropMenue[];
  onClick: () => void;
  Icon: React.ReactNode;
  text: string;
}

export const TextButtonWithDropMenu: React.FC<ITextButtonWithDropMenu> = (props) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Box onClick={() => props.onClick()} sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        display: 'flex',
        flexDirection: 'row',
        padding: '1rem',
        flex: 'auto',
        cursor: 'pointer'
      }} mb={2}>
        {props.Icon}
        <Body2 ml={2}>
          {props.text}
        </Body2>
      </Box>
      <Box mt={-1} ml={1}>
        <DropMenue info={props} items={props.items} verticalMenueSvg={false} />
      </Box>
    </Box>
  )
} 