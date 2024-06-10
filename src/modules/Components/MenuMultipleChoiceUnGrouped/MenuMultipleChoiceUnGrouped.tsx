import React from 'react';
import { TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { ProductMember } from 'types/PackageSetup/ProductMember';

import { Body2 } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { SearchSvg } from '@flyksoft/icons/svg';
const ITEM_HEIGHT = 48;

interface IMenuMultipleChoiceUnGroupedProps {
  id: string;
  handleClose: () => void;
  handleChange: (value: ProductMember) => void;
  boxRef: any;
  options: ProductMember[];
  selected: ProductMember[];
}

export const MenuMultipleChoiceUnGrouped: React.FC<
  IMenuMultipleChoiceUnGroupedProps
> = (props) => {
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
          },
        }}
        sx={{
          '& .MuiList-root': { paddingTop: '0' },
        }}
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
        {props.options.map((option) => (
          <MenuItem
            onClick={() => props.handleChange(option)}
            key={option.id}
            value={option.id}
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
                checked={props.selected.some((sel) => sel.id === option.id)}
              />
              <ListItemText
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: '600',
                  },
                }}
                primary={option.name}
              />
            </Box>
            <Box>
              <Body2 fontSize={12} fontWeight={600}>
                {`${option.currencyType} ${option.price}`}
              </Body2>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
