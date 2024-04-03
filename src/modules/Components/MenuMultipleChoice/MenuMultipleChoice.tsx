import React, { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';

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

interface IMenuMultipleChoiceProps {
  id: string;
  handleClose: () => void;
  handleChange: () => void;
  boxRef: any;
  options: string[];
  selected: string[];
}

export const MenuMultipleChoice: React.FC<IMenuMultipleChoiceProps> = (props) => {
  const [branch, setBranch] = useState<string[]>([]);
  const handleChange = (value: string) => {
    setBranch((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    })
  };
  return (
    <div>
      <Menu
        id={props.id}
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