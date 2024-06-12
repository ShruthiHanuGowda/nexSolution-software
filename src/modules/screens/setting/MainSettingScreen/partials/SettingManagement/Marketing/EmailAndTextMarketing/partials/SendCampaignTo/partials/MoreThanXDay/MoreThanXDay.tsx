import React, { useState } from 'react';
import Menu from '@mui/material/Menu';

import { Body2, Button, FormControl } from '@flyksoft/design/components';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

const ITEM_HEIGHT = 60;

export const MoreThanXDayMenu: React.FC<any> = (props) => {
  const [includeCustomers, setIncludeCustomers] = useState<boolean>(false);
  return (
    <FormControl sx={{ m: 1, width: '100%' }}>
      <Menu
        id={props.menuId}
        MenuListProps={{
          'aria-labelledby': 'long-button2',
        }}
        anchorEl={props.boxRef.current}
        open={props.value === 'More than(x) days ago'}
        onClose={props.handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: 'auto',
          },
        }}
        sx={{ '& .MuiList-root': { padding: '1rem' } }}
      >
        <Grid container direction={'column'}>
          <Grid item my={2}>
            <Body2 fontSize={14} fontWeight={500}>
              Last appointment more than
            </Body2>
          </Grid>
          <Grid
            container
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <Grid item lg={4}>
              <InputText
                value={props.dayValue}
                onChange={(e) => props.onChangeDay(e.target.value)}
                size='small'
                type='number'
                placeholder='e.g. 20'
              />
            </Grid>
            <Grid lg={7} item sx={{ textAlign: 'start' }}>
              <Body2 fontSize={14} fontWeight={500}>
                days ago
              </Body2>
            </Grid>
          </Grid>
          <Grid item mb={2} mt={4}>
            <FormControlLabel
              control={
                <Switch
                  checked={props.enabledValue}
                  onChange={() => props.onChangeEnable()}
                  name='Include customers with no appointments'
                />
              }
              label='Include customers with no appointments'
            />
          </Grid>
          <Grid item>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() =>
                props.handleClick(parseInt(props.dayValue), includeCustomers)
              }
            >
              Apply
            </Button>
          </Grid>
        </Grid>
      </Menu>
    </FormControl>
  );
};
