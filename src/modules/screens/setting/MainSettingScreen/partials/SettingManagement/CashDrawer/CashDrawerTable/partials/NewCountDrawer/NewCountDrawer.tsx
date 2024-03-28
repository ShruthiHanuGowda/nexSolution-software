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

const InfoDrawer = [
  { name: 'Expected', value: 'AED 00.00' },
  { name: 'Actual', value: 'AED 00.00' },
  { name: 'Difference', value: 'AED 00.00' },
]

export const NewCountDrawer: FunctionComponent<any> = (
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
              <Subtitle2>New Count</Subtitle2>
            </Box>
            <Grid>
              <Grid container lg={12} direction={"row"}>
                <Grid lg={7}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 500,
                      fontSize: 13,
                    }}
                    mb={1}
                  >
                    Bill amount
                  </Body2>
                  <InputText
                    value={'e.g.AED 1000.00'}
                    onChange={(e) => console.log('hi')}
                    size='small'
                    placeholder='Enter gift card number'
                  />
                </Grid>
                <Grid lg={4} ml={1}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 500,
                      fontSize: 13,
                    }}
                    mb={1}
                  >
                    Quantity
                  </Body2>
                  <InputText
                    value={'e.g. 10'}
                    onChange={(e) => console.log('by')}
                    size='small'
                    placeholder='AED 00.00'
                  />
                </Grid>
              </Grid>
              <Grid item mt={2}>
                <ClickText ClickIcon={<AddSquare style={{ width: 15, height: 15 }} />} onClick={() => console.log('hiby')} text="Add tier" />
              </Grid>
              <Grid item lg={12} mt={3} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body2 fontSize={16} fontWeight={500}>
                  Expected
                </Body2>
                <Body2 fontSize={16} fontWeight={500}>
                  AED 00.00
                </Body2>
              </Grid>
              <Grid item lg={12} mt={3} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body2 fontSize={16} fontWeight={500}>
                  Actual
                </Body2>
                <Body2 fontSize={16} fontWeight={500}>
                  AED 00.00
                </Body2>
              </Grid>
              <Grid item lg={12} mt={3} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body2 fontSize={16} fontWeight={500}>
                  Difference
                </Body2>
                <Body2 fontSize={16} fontWeight={500} sx={{
                  color: '#EB5F8C'
                }}>
                  - AED 00.00
                </Body2>
              </Grid>
              <Grid mt={3}>
                <Body2 fontSize={13} fontWeight={500} mb={1}>
                  Notes
                </Body2>
                <InputText
                  multiline
                  rows={2}
                  onChange={(e) => console.log('hi')}
                  size='small'
                  placeholder='Enter additional notes(optional)'
                />
              </Grid>
              <Box mt={20} sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined'>Cancel</Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                >
                  Add
                </Button>
              </Box>
            </Grid>
          </Box>
        </Drawer>
      </div >
    </>
  );
};
