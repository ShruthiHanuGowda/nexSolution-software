import React from 'react';
import { MenuItem } from '@flyksoft/design/components';
import { FormControl } from '@flyksoft/design/components';
import Menu from '@mui/material/Menu';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { TextField } from '@mui/material';
import { SearchSvg } from '@flyksoft/icons/svg';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

const ITEM_HEIGHT = 48;

export const CustomTimePeriodMenu: React.FC<any> = (props) => {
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
        sx={{ '& .MuiList-root': { padding: '1rem' } }}
      >
        <Grid item>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: '1rem',
            }}>
            <Box>
              <Body2 mb={1} fontWeight={500} fontSize={14}>
                Start date
              </Body2>
              <InputText
                value={''}
                onChange={(e) => console.log('ho')}
                size='small'
                placeholder='Enter campaign name' />
            </Box>
            <Box sx={{ marginLeft: '1rem' }}>
              <Body2 mb={1} fontWeight={500} fontSize={14}>
                End date
              </Body2>
              <InputText
                value={''}
                onChange={(e) => console.log('ho')}
                size='small'
                placeholder='Enter campaign name' />
            </Box>
          </Box>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            onClick={() => props.handleClick()}
          >
            Apply
          </Button>
        </Grid>
      </Menu>
    </FormControl>
  )
}