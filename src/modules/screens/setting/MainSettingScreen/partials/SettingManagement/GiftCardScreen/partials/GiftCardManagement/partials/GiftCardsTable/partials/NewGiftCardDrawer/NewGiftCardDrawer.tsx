import {
  Body2,
  Button,
  ButtonBase,
  Drawer,
  InputText,
  Subtitle2,
} from '@flyksoft/design';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';
import { useCreateGiftCards } from 'apis/settings/giftCards/useGiftCards';
import { useFormik } from 'formik';
import { useAtom } from 'jotai';
import { FC, useEffect, useState } from 'react';

import SearchShowCustomer from '@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardsTable/partials/SearchShowCustomer/SearchShowCustomer';
import { drawerManager } from '../../GiftCardsTable';

export const NewGiftCardDrawer: FC<any> = (props) => {
  const {
    handleCreateNewGiftCard,
    isLoading: handleCreateNewGiftCardLoading,
    isSuccess,
  } = useCreateGiftCards();
  const [, setNewTimeDrawerOpen] = useAtom(drawerManager);
  const [customer, setCustomer] = useState();
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const formik = useFormik<newGiftCardsProps>({
    initialValues: {
      code: undefined,
      balance: undefined,
      customer: undefined,
      note: undefined,
      purchaseBy: undefined,
    },

    onSubmit: async (values) => {
      try {
        await handleCreateNewGiftCard(values);
        setNewTimeDrawerOpen(false);
      } catch (error) {
        console.error(error);
      }
    },

    // validationSchema: customerSchema,
  });

  useEffect(() => {
    console.log('ssss', customer, showAddCustomer);
  }, [customer, showAddCustomer]);
  return (
    <>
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
            <Subtitle2 className=''>New Gift Card</Subtitle2>
          </Box>
          <form
            onSubmit={(e) => {
              console.log({ e });
              e.preventDefault();
              formik.handleSubmit(e);
              console.log(formik.errors);
            }}
          >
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
                  name='code'
                  value={formik.values.code}
                  onChange={formik.handleChange}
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
                  name='balance'
                  value={formik.values.balance}
                  onChange={formik.handleChange}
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
                <SearchShowCustomer
                  customer={customer}
                  value={formik.values.customer}
                  name='customer'
                  setCustomer={(e: any) => formik.setFieldValue('customer', e)}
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
                  Purchasing Customer
                </Body2>
                <SearchShowCustomer
                  customer={customer}
                  value={formik.values.purchaseBy}
                  name='purchaseBy'
                  setCustomer={(e: any) =>
                    formik.setFieldValue('purchaseBy', e)
                  }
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
                  name='notes'
                  value={formik.values.note}
                  onChange={formik.handleChange}
                  size='small'
                  placeholder=''
                  multiline
                />
              </Grid>
              <Box
                mt={20}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 2,
                  py: 4,
                }}
              >
                <Button
                  variant='outlined'
                  type='reset'
                  onClick={() => setNewTimeDrawerOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  type='submit'
                >
                  Apply
                </Button>
              </Box>
            </Grid>
          </form>
        </Box>
      </Drawer>
    </>
  );
};
