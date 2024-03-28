import { FunctionComponent, useState } from 'react';
import { Body2 } from '@flyksoft/design';
import { InputText } from '@flyksoft/design';
import {
  Button,
  ButtonBase,
  Drawer,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Subtitle2 } from '@flyksoft/design';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';

export const CurrentCashDrawer: FunctionComponent<any> = (
  props
) => {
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
              <Subtitle2>Current cash drawer</Subtitle2>
            </Box>
          </Box>
        </Drawer>
      </div>
    </>
  );
};
