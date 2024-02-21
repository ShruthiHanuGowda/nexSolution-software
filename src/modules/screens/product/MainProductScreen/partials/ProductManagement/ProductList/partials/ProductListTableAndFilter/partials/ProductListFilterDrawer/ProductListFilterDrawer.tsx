import { FunctionComponent } from 'react';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

import { TableFilterDrawerProps } from './TableFilterDrawer.types';

export const ProductListFilterDrawer: FunctionComponent<
  TableFilterDrawerProps
> = (props) => {
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <ButtonBase onClick={props.onClose}>
          <CloseSvg />
        </ButtonBase>
        <Subtitle2>Filter</Subtitle2>
      </Box>
      <Box sx={{ display: 'grid', gap: 4 }}>
        <Select label='Categories' placeholder='Select Category' fullWidth>
          {[
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Select label='Vendor' placeholder='none' fullWidth>
          {[
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Select label='Sort by' placeholder='category' fullWidth>
          {[
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
            { value: 'Any Time', lable: 'Any Time' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Box
          mt={20}
          sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}
        >
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
          >
            Apply
          </Button>
        </Box>
      </Box>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
