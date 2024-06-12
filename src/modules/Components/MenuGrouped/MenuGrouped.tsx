import React from 'react';
import { TextField } from '@mui/material';
import Menu from '@mui/material/Menu';

import { FormControl, MenuItem } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { SearchSvg } from '@flyksoft/icons/svg';

const ITEM_HEIGHT = 80;

interface IItem {
  value: 'string';
  disabled: boolean;
  onClick?: () => void;
}

interface IMenuGroupedProps {
  value: string;
  handleClick: (value: string) => void;
  boxRef: any;
  handleClose: () => void;
  items: IItem[];
  menuId: string;
  searchBar?: boolean;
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
        {props.searchBar && (
          <Grid
            item
            pt={0}
            mt={0}
            sx={{
              backgroundColor: '#F0F0F0',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Box ml={2}>
              <SearchSvg />
            </Box>
            <TextField
              sx={{
                backgroundColor: '#F0F0F0',
                '& .MuiInputBase-root': { border: 'none' },
                '& .MuiInputBase-root:focus-within': { border: 'none' },
                '& .MuiInputBase-root:hover': { border: 'none' },
              }}
              placeholder='search category'
            />
          </Grid>
        )}
        {props.items.map((item) => (
          <MenuItem
            onClick={() => {
              props.handleClick(item.value);
              props.handleClose();
            }}
            disabled={item.disabled}
          >
            {item.value}
          </MenuItem>
        ))}
      </Menu>
    </FormControl>
  );
};
