import React from 'react';
import { Body2, MenuItem } from '@flyksoft/design/components';
import { FormControl } from '@flyksoft/design/components';
import Menu from '@mui/material/Menu';
import { SearchSvg } from '@flyksoft/icons/svg';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { TextField } from '@mui/material';

const ITEM_HEIGHT = 48;

interface IItem {
  value: { title: string; sub: string };
  disabled: boolean;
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

export const MenueListGroupedWithSearch: React.FC<IMenuGroupedProps> = (props) => {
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
        {props.searchBar && <Grid item pt={0} mt={0} sx={{
          backgroundColor: '#F0F0F0',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center'
        }}>
          <Box ml={2}>
            <SearchSvg />
          </Box>
          <TextField
            sx={{
              backgroundColor: '#F0F0F0',
              '& .MuiInputBase-root': { border: 'none' },
              '& .MuiInputBase-root:focus-within': { border: 'none' },
              '& .MuiInputBase-root:hover': { border: 'none' },
            }} placeholder='search category' />
        </Grid>}
        {props.items.map((item) => (
          <MenuItem
            sx={{ justifyContent: 'space-between' }}
            onClick={() => {
              props.handleClick(item.value);
              props.handleClose();
            }}
            disabled={item.disabled}>
            <Body2>
              {item.value.title}
            </Body2>  
            {!item.disabled && <Body2>
              {item.value.sub}
            </Body2>}
          </MenuItem>
        ))}
      </Menu>
    </FormControl>
  )
}