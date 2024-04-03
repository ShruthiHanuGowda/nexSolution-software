import React from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { TextField } from '@mui/material';
import { SearchSvg } from '@flyksoft/icons/svg';
const ITEM_HEIGHT = 48;

interface IOption {
  value: string;
  disabled: boolean;
}

interface IMenuMultipleChoiceGroupedProps {
  id: string;
  handleClose: () => void;
  handleChange: () => void;
  boxRef: any;
  options: IOption[];
  selected: IOption[];
}

export const MenuMultipleChoiceGrouped: React.FC<IMenuMultipleChoiceGroupedProps> = (props) => {
  console.log('options: ', props.options);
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
            paddingTop: '0'
          },
        }}
        sx={{ paddingTop: '0', '& .MuiList-root': { paddingTop: '0' } }}
      >
        <Grid item pt={0} mt={0} sx={{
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
        </Grid>
        {props.options.map((option: IOption) => (
          <MenuItem
            disabled={option.disabled}
            onClick={() => props.handleChange(option.value)}
            key={option.value}
            value={option.value}
            sx={{ py: 0 }}
          >
            {!option.disabled ?
              <>
                <Checkbox
                  checked={props.selected.indexOf(option.value) > -1}
                />
                <ListItemText primary={option.value} />
              </> : <ListItemText sx={{
                color: '#808080'
              }} primary={option.value} />
            }
          </MenuItem>
        ))}
      </Menu>
    </div >
  );
}