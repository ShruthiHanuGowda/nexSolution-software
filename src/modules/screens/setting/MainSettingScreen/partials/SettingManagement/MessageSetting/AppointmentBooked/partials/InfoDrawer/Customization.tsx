import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg';
export const Customization = () => {
  return (
    <Box mt={4} sx={{
      borderTop: '10px solid #E0DDEE !important',
      border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
      borderRadius: (theme: any) => theme.spacing(1.5),
      boxShadow: (theme: any) => theme.shadows[11],
      backgroundColor: 'white',
    }} p={2}>


      <Body2>
        Please note:
        If you'd like to customize the cancellation policy, go to the<Body2 sx={{
          color: '#5546A0', width: 'fit-content', borderBottom: '1px solid #5546A0'
        }}>
          Cancelation Setting</Body2>
      </Body2>
      <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
        Additional Text
      </Body2>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          pt: 0,
        }}
      >
        <Button
          sx={{ px: 5 }}
          variant='outlined'
          onClick={() => { }}
        >
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 6 }}
          variant='contained'
          onClick={() => { }}
        >
          Save
        </Button>
      </Box>
    </Box>

  )
}