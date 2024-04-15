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

export const NewGiftCardDrawer: FunctionComponent<any> = (
  props
) => {
  const [newGiftCardInfo, setNewGiftCardInfo] = useState({
    number: null,
    balance: null,
    ownerCustomer: null,
    notes: null,
  });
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
              <Subtitle2>New Gift Card</Subtitle2>
            </Box>
            <Grid>
              <Grid item lg={12}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Number
                </Body2>
                <InputText
                  value={newGiftCardInfo.number}
                  onChange={(e) => setNewGiftCardInfo(prevState => ({ ...prevState, number: e.target.value }))}
                  size='small'
                  placeholder='Enter gift card number'
                />
              </Grid>
              <Grid item lg={12} mt={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Balance
                </Body2>
                <InputText
                  value={newGiftCardInfo.balance}
                  onChange={(e) => setNewGiftCardInfo(prevState => ({ ...prevState, balance: e.target.value }))}
                  size='small'
                  placeholder='AED 00.00'
                />
              </Grid>
              <Grid item lg={12} mt={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Owner Customer
                </Body2>
                <InputText
                  value={newGiftCardInfo.ownerCustomer}
                  onChange={(e) => setNewGiftCardInfo(prevState => ({ ...prevState, ownerCustomer: e.target.value }))}
                  size='small'
                  placeholder='Search or create customer'
                />
              </Grid>
              <Grid item lg={12} mt={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Notes
                </Body2>
                <InputText
                  value={newGiftCardInfo.notes}
                  onChange={(e) => setNewGiftCardInfo(prevState => ({ ...prevState, notes: e.target.value }))}
                  size='small'
                  placeholder=''
                  multiline
                />
              </Grid>
              <Box mt={20} sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
                <Button variant='outlined'>Cancel</Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                >
                  Apply
                </Button>
              </Box>
            </Grid>
          </Box>
        </Drawer>
      </div>
    </>
  );
};
