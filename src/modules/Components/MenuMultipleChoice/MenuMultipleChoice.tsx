import React, { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';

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
        sx={{ '& .MuiList-root': { paddingBottom: '0' } }}
      >
        {props.options.map((option) => (
          <MenuItem onClick={() => props.handleChange(option)} key={option} value={option} sx={{ py: 0 }}>
            <Checkbox checked={props.selected.indexOf(option) > -1} />
            <ListItemText primary={option} />
          </MenuItem>
        ))}
        <Grid item p={1} sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Body2 sx={{ cursor: 'pointer', borderBottom: '1px solid ' }}>
            Select all
          </Body2>
          <Body2 sx={{
            cursor: 'pointer', color: '#5546A0'
          }}>
            Done
          </Body2>
        </Grid>
      </Menu>
    </div>
  );
}