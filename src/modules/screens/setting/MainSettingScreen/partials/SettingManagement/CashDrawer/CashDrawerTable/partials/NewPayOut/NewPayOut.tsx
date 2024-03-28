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

export const NewPayOut: FunctionComponent<any> = (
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
              <Subtitle2>New Pay-Out</Subtitle2>
            </Box>
            <Grid>
              <Grid item lg={12}>
                <Body2 fontSize={13} fontWeight={500} mb={1}>
                  Amount to pay in
                </Body2>
                <InputText
                  onChange={(e) => console.log('hi')}
                  size='small'
                  placeholder='Enter the amount to pay in'
                />
              </Grid>
              <Grid mt={3} item lg={12}>
                <Body2 fontSize={13} fontWeight={500} mb={1}>
                  Amount after pay-out
                </Body2>
                <InputText
                  onChange={(e) => console.log('by')}
                  size='small'
                  placeholder='Or enter the amount to stay in the drawer'
                />
              </Grid>
              <Grid mt={3} item lg={12}>
                <Body2 fontSize={13} fontWeight={500} mb={1}>
                  Description(Optional)
                </Body2>
                <InputText
                  onChange={(e) => console.log('by')}
                  size='small'
                  placeholder='Or enter the amount to stay in the drawer'
                />
              </Grid>
            </Grid>
            <Box mt={25} sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined'>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
              >
                Save
              </Button>
            </Box>

          </Box>
        </Drawer>
      </div>
    </>
  );
};
