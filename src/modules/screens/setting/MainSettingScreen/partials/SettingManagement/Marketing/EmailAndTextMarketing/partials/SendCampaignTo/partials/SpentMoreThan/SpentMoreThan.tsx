import React, { useState } from 'react';
import { FormControl } from '@flyksoft/design/components';
import Menu from '@mui/material/Menu';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import {
  Switch,
  FormControlLabel,
} from '@flyksoft/design/components/importer';

const ITEM_HEIGHT = 60;

export const SpentMoreThanMenu: React.FC<any> = (props) => {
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
        <Grid container direction={"column"}>
          <Grid item my={2}>
            <Body2 fontSize={14} fontWeight={500}>
              Spent more than
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <InputText
              value={''}
              onChange={(e) => console.log('ho')}
              size='small'
              placeholder='e.g. AED 100.00' />
          </Grid>
          <Grid item>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => props.handleClick()}
            >
              Done
            </Button>
          </Grid>
        </Grid>
      </Menu>
    </FormControl>
  )
}