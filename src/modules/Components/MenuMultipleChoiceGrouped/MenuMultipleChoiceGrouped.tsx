import React from 'react';
import { TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { Box, Grid } from '@flyksoft/design/components/importer';
import { SearchSvg } from '@flyksoft/icons/svg';
const ITEM_HEIGHT = 68;

interface IService {
  name: string;
  id: string;
}
interface IOption {
  name: string;
  id: string;
  services: IService[];
}

interface IMenuMultipleChoiceGroupedProps {
  id: string;
  handleClose: () => void;
  handleChange: (value: IOption) => void;
  boxRef: any;
  options: IOption[];
  selected: IOption[];
}

export const MenuMultipleChoiceGrouped: React.FC<
  IMenuMultipleChoiceGroupedProps
> = (props) => {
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
            paddingTop: '0',
          },
        }}
        sx={{ paddingTop: '0', '& .MuiList-root': { paddingTop: '0' } }}
      >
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
        {props.options.map((option) => {
          return (
            <div>
              <MenuItem
                disabled={true}
                onClick={() => console.log('meanng')}
                key={option.id}
                sx={{ py: 0 }}
              >
                <ListItemText
                  sx={{
                    color: '#808080',
                  }}
                  primary={option.name}
                />
              </MenuItem>
              {option.services.map((service) => {
                return (
                  <MenuItem
                    disabled={false}
                    onClick={() => props.handleChange(service)}
                    key={service.id}
                    value={service.id}
                    sx={{ py: 0 }}
                  >
                    <Checkbox
                      checked={props.selected.some(
                        (sel) => sel.id === service.id
                      )}
                    />
                    <ListItemText primary={service.name} />
                  </MenuItem>
                );
              })}
            </div>
          );
        })}
        {/* {props.options.map((option: IOption) => (
          <MenuItem
            disabled={option.disabled}
            onClick={() => props.handleChange(option.value)}
            key={option.value}
            value={option.value}
            sx={{ py: 0 }}
          >
            {!option.disabled ? (
              <>
                <Checkbox checked={props.selected.indexOf(option.value) > -1} />
                <ListItemText primary={option.value} />
              </>
            ) : (
              <ListItemText
                sx={{
                  color: '#808080',
                }}
                primary={option.value}
              />
            )}
          </MenuItem>
        ))} */}
      </Menu>
    </div>
  );
};
