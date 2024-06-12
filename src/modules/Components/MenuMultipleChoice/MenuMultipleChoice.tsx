import React from 'react';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';

const ITEM_HEIGHT = 60;

interface IMenuMultipleChoiceProps {
  id: string;
  handleClose: () => void;
  handleChange: (value: any) => void;
  boxRef: any;
  options: any[];
  selected: string[];
  ItemHeight?: number;
  footerOpt?: boolean;
}

export const MenuMultipleChoice: React.FC<IMenuMultipleChoiceProps> = (
  props
) => {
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
            maxHeight: props?.ItemHeight ? props.ItemHeight : ITEM_HEIGHT * 4.5,
            width: '400px',
          },
        }}
        sx={{ '& .MuiList-root': { paddingBottom: '0' } }}
      >
        {props?.options?.map((option) => (
          <MenuItem
            onClick={() => props.handleChange(option)}
            key={option.id}
            value={option.name}
            sx={{ py: 0 }}
          >
            <Checkbox
              checked={props.selected.some((opt) => opt.name === option.name)}
            />
            <ListItemText primary={option.name} />
          </MenuItem>
        ))}
        {!props?.footerOpt ? (
          <Grid
            item
            p={1}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Body2 sx={{ cursor: 'pointer', borderBottom: '1px solid ' }}>
              Select all
            </Body2>
            <Body2
              sx={{
                cursor: 'pointer',
                color: '#5546A0',
              }}
            >
              Done
            </Body2>
          </Grid>
        ) : null}
      </Menu>
    </div>
  );
};
