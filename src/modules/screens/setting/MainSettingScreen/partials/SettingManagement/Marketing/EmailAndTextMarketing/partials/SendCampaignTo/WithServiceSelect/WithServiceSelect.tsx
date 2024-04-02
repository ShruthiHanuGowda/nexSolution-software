import React, { useState, useEffect, useRef } from 'react';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { SelectChangeEvent } from '@mui/material/Select';
import { Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';

const options = [
  'None',
  'Atria',
  'Callisto',
  'Dione',
  'Ganymede',
  'Hangouts Call',
  'Luna',
  'Oberon',
  'Phobos',
  'Pyxis',
  'Sedna',
  'Titania',
  'Triton',
  'Umbriel',
];

const ITEM_HEIGHT = 48;

export function WithServiceSelect(props: any) {
  const [branch, setBranch] = useState<string[]>([]);
  const handleChange = (value: string) => {
    setBranch((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value)
      } else {
        return [...prevState, value]
      }
    })
  };
  console.log('branch: ', branch)
  return (
    <div>
      <Menu
        id="long-menu"
        MenuListProps={{
          'aria-labelledby': 'long-button',
        }}
        anchorEl={props.boxRef.current}
        open={true}
        onClose={() => props.handleClose()}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: '400px',
          },
        }}
      >
        {options.map((option) => (
          <MenuItem onClick={() => handleChange(option)} key={option} value={option} sx={{ py: 0 }}>
            <Checkbox checked={branch.indexOf(option) > -1} />
            <ListItemText primary={option} />
          </MenuItem>
        ))}

      </Menu>
    </div>
  );
}