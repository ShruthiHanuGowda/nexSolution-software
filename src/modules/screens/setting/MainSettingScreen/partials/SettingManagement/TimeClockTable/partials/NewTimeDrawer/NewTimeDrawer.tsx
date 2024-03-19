import { useState, FunctionComponent } from 'react';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  InputText,
  MenuItem,
  Select,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { SimpleTextField } from './partials/SimpleTextField/SimpleTextField';

import './NewTimeDrawer.css'
export const NewTimeDrawer: FunctionComponent<any> = (
  props
) => {
  const [note, setNote] = useState<string>('')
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
        <Subtitle2>New Time Card</Subtitle2>
      </Box>
      <Box sx={{ display: 'grid', gap: 4 }}>
        <Select label='Location' value='Beautiful minds salon' fullWidth>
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
        <Select label='Employee' value='Select employee' fullWidth>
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
        <Select label='Time Period' value='Sat, feb 3, 2024' fullWidth>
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
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 500,
              fontSize: 13,
            }}
          >
            Clock-In
          </Body2>
          <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'row' }}>
            <SimpleTextField value='08' onChange={(value) => console.log(value)} />
            <Box>
              <Body2 sx={{ display: 'flex', alignItems: 'center', justifyContent: " center", width: '20px', marginTop: '1rem', fontWeight: 500 }}>:</Body2>
            </Box>
            <SimpleTextField value='00' onChange={(value) => console.log(value)} />
            <Box ml={2} sx={{ minWidth: '150px' }}>
              <Select value='AM' fullWidth>
                {[
                  { value: 'AM', lable: 'AM' },
                  { value: 'PM', lable: 'PM' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </Box>
          </Box>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 500,
              fontSize: 13,
            }}
            mt={2}
          >
            Clock-Out
          </Body2>
          <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'row' }}>
            <SimpleTextField value='08' onChange={(value) => console.log(value)} />
            <Box>
              <Body2 sx={{ display: 'flex', alignItems: 'center', justifyContent: " center", width: '20px', marginTop: '1rem', fontWeight: 500 }}>:</Body2>
            </Box>
            <SimpleTextField value='00' onChange={(value) => console.log(value)} />
            <Box ml={2} sx={{ minWidth: '150px' }}>
              <Select value='AM' fullWidth>
                {[
                  { value: 'AM', lable: 'AM' },
                  { value: 'PM', lable: 'PM' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </Box>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: "center" }}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Note
          </Body2>
          <InputText
            value={note}
            onChange={(e) => setNote(e.target.value)}
            size='small'
            placeholder='Add a note'
          />
        </Box>

        <Box mt={20} sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
          >
            Add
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
