import React from 'react';
import { TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { Body2 } from '@flyksoft/design/components';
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
        {props?.options?.map((option) => {
          return (
            <div style={{ backgroundColor: '#F7F7F9' }}>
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
              {option?.services?.map((service) => {
                return (
                  <MenuItem
                    disabled={false}
                    onClick={() => props.handleChange(service)}
                    key={service.id}
                    value={service.id}
                    sx={{ py: 0, justifyContent: 'space-between' }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <Checkbox
                        checked={props.selected.some(
                          (sel) => sel.id === service.id
                        )}
                      />
                      <ListItemText
                        sx={{
                          '& .MuiTypography-root': {
                            fontSize: '14px',
                            fontWeight: '600',
                          },
                        }}
                        primary={service.name}
                      />
                    </Box>
                    <Body2
                      fontWeight={600}
                      fontSize={12}
                    >{`${service?.currencyType} ${service?.price}`}</Body2>
                  </MenuItem>
                );
              })}
            </div>
          );
        })}
      </Menu>
    </div>
  );
};
