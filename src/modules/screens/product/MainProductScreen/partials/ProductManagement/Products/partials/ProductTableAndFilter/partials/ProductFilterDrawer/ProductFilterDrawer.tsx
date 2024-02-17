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

export const ProductFilterDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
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
        <Select label='Any Time' placeholder='Had first appointment' fullWidth>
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
        <Select label='Any Time' placeholder='Had first appointment' fullWidth>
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
        <Select label='Any Time' placeholder='Had first appointment' fullWidth>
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
        <Box>
          <FormControlLabel
            sx={{
              alignContent: 'center',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch size='medium' />}
            label='Last appointment'
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              fontWeight: 600,
              pl: { lg: 6, xs: 4 },
              color: (theme) => theme.palette.grey[400],
              gap: 1,
            }}
          >
            <Body2>More than</Body2>
            <InputText
              sx={{
                width: '40px',
                alignSelf: 'flex-start',
                pl: '0 !important',
                '& input': {
                  p: '0 !important',
                },
              }}
              size='small'
              variant='outlined'
            />
            <Body2>days ago</Body2>
          </Box>
        </Box>
        <Box>
          <FormControlLabel
            sx={{
              alignContent: 'center',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch size='medium' />}
            label='Future appointment'
          />
          <Box sx={{ pl: { lg: 5, xs: 4 } }}>
            <Select defaultValue={'Any Time'} fullWidth>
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
          </Box>
        </Box>
        <Box>
          <FormControlLabel
            sx={{
              alignContent: 'center',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch size='medium' />}
            label='Had service'
          />
          <Box sx={{ pl: { lg: 5, xs: 4 } }}>
            <Select defaultValue={'Any Time'} fullWidth>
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
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
          >
            Done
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
