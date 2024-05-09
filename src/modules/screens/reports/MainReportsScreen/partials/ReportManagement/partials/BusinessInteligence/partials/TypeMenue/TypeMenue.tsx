import React, { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { FormControl } from '@flyksoft/design';

interface IMenuGroupedProps {
  boxRef: any;
  handleClose: () => void | undefined;
  menueId: string;
}

export const TypeMenu: React.FC<IMenuGroupedProps> = (props) => {
  const [type, setType] = useState('');
  return (
    <div>
      <FormControl sx={{ width: '100%', padding: 1 }}>
        <Menu
          id={props.menueId}
          MenuListProps={{
            'aria-labelledby': 'long-button2',
          }}
          anchorEl={props.boxRef.current}
          open={true}
          onClose={() => props.handleClose()}
        >
          <MenuItem
            onClick={() => {
              props.handleClose();
            }}
            disabled={false}
          >
            Appointments (All Clients)
          </MenuItem>{' '}
          <MenuItem
            onClick={() => {
              props.handleClose();
            }}
            disabled={false}
          >
            Appointments (New Clients)
          </MenuItem>
        </Menu>
      </FormControl>
    </div>
  );
};
