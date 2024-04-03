import React from 'react';
import { MenuItem } from '@flyksoft/design/components';
import { FormControl } from '@flyksoft/design/components';
import Menu from '@mui/material/Menu';

const ITEM_HEIGHT = 48;

interface IItem {
  value: 'string';
  disabled: boolean;
}

interface IMenuGroupedProps {
  value: string;
  handleClick: (value: string) => void;
  boxRef: any;
  handleClose: () => void;
  items: IItem[];
  menuId: string;
}

export const MenuGrouped: React.FC<IMenuGroupedProps> = (props) => {
  return (
    <FormControl sx={{ m: 1, width: '100%' }}>
      <Menu
        id={props.menuId}
        MenuListProps={{
          'aria-labelledby': 'long-button2',
        }}
        anchorEl={props.boxRef.current}
        open={true}
        onClose={props.handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: 'auto',
          },
        }}
      >
        {props.items.map((item) => (
          <MenuItem
            onClick={() => {
              props.handleClick(item.value);
              props.handleClose();
            }}
            disabled={item.disabled}>
            {item.value}
          </MenuItem>
        ))}
      </Menu>
    </FormControl>
  )
}