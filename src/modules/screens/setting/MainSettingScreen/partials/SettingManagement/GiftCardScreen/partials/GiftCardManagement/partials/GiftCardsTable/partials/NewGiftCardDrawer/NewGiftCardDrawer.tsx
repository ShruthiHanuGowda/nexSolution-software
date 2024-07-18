import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  createCustomerShortCut,
  useCreateCustomerShortCut,
} from 'apis/Customer/customerApi';
import {
  editNewGiftCards,
  postGiftcardNumber,
} from 'apis/settings/giftCards/getGiftCards';
import {
  useCreateGiftCards,
  useGetGiftCardDetails,
} from 'apis/settings/giftCards/useGiftCards';
import { useFormik } from 'formik';
import { parsePhoneNumber } from 'helpers/phone';
import { useAtom, useSetAtom } from 'jotai';
import { MuiTelInput } from 'mui-tel-input';
import { newGiftCardsProps } from 'types/Setting/GiftCards/giftCards';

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
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import SearchShowCustomer from '@flyksoft/modules/screens/setting/MainSettingScreen/partials/SettingManagement/GiftCardScreen/partials/GiftCardManagement/partials/GiftCardsTable/partials/SearchShowCustomer/SearchShowCustomer';

import { drawerManager } from '../../GiftCardsTable';

export const NewGiftCardDrawer: FC<any> = (props) => {
  const {
    handleCreateNewGiftCard,
    isLoading: handleCreateNewGiftCardLoading,
    isSuccess,
  } = useCreateGiftCards();

  const {
    data: giftCardDetails,
    isLoading: giftCardDetailsLoading,
    refetch,
  } = useGetGiftCardDetails(props.Editing.giftId, {
    enabled: !!props.Editing.showModal,
  });

  const [, setNewTimeDrawerOpen] = useAtom(drawerManager);
  const setAlert = useSetAtom(alertAtom);
  const { t } = useTranslation();
  const [customer, setCustomer] = useState();
  const [purchaseBy, setPurchaseBy] = useState();

  const [autoGenerateNumber, setautoGenerateNumber] = useState<{
    number: string;
    autoGenerateNumber: true;
  }>();
  const [showAddCustomer, setShowAddCustomer] = useState({
    customer: false,
    purchaseBy: false,
  });
  const formik = useFormik<newGiftCardsProps>({
    initialValues: {
      code: undefined,
      balance: undefined,
      customer: undefined,
      note: undefined,
      purchaseBy: undefined,
      id: undefined,
    },

    onSubmit: async (values) => {
      try {
        if (props.Editing.showModal) {
          await editNewGiftCards(values);
          refetch();
          setAlert({
            open: true,
            message: `GiftCard edit successfully!`,
            severity: 'success',
          });
        } else {
          await handleCreateNewGiftCard(values);
          setAlert({
            open: true,
            message: `GiftCard create successfully!`,
            severity: 'success',
          });
        }
        setNewTimeDrawerOpen(false);
        props.onClose();
      } catch (error) {
        console.error(error);
      }
    },

    // validationSchema: customerSchema,
  });

  const getGiftcardautoGenerateNumberStatus = async () => {
    const result = await postGiftcardNumber();
    if (result.autoGenerateNumber) {
      formik.setFieldValue('code', result.number);
    }
    setautoGenerateNumber(result);
  };

  useEffect(() => {
    if (giftCardDetails && !!props.Editing.showModal) {
      formik.setFieldValue('code', giftCardDetails.code);
      formik.setFieldValue('balance', giftCardDetails.balance);
      formik.setFieldValue('customer', giftCardDetails.customer.id);
      formik.setFieldValue('purchaseBy', giftCardDetails.purchaseBy.id);
      formik.setFieldValue('note', giftCardDetails.note);
      formik.setFieldValue('id', giftCardDetails.id);
    }
  }, [giftCardDetails, props.Editing.showModal]);

  useEffect(() => {
    if (props.Editing.showModal) {
      refetch();
    }
  }, [props.Editing.showModal]);

  useEffect(() => {
    if (!props.Editing.showModal) {
      formik.setFieldValue('code', undefined);
      formik.setFieldValue('balance', undefined);
      formik.setFieldValue('customer', undefined);
      formik.setFieldValue('purchaseBy', undefined);
      formik.setFieldValue('note', undefined);
      formik.setFieldValue('id', undefined);
    }
    getGiftcardautoGenerateNumberStatus();
  }, [props.open]);

  if (giftCardDetailsLoading) {
    return (
      <>
        <Loading />
      </>
    );
  }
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
            {props.Editing.showModal ? (
              <Subtitle2 className=''>{t('Edit Gift Card')}</Subtitle2>
            ) : (
              <Subtitle2 className=''>{t('New Gift Card')}</Subtitle2>
            )}
          </Box>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              formik.handleSubmit(e);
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
                  {t('Number')}
                </Body2>

                <InputText
                  disabled={autoGenerateNumber?.autoGenerateNumber}
                  name='code'
                  value={
                    autoGenerateNumber?.autoGenerateNumber
                      ? autoGenerateNumber?.number
                      : formik.values.code
                  }
                  onChange={formik.handleChange}
                  size='small'
                  placeholder={t('Enter gift card number')}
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
                  {t('Balance')}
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
                  {t('Owner Customer')}
                </Body2>

                {showAddCustomer.customer ? (
                  <AddNewCustomer
                    customerResultID={(e: any) => {
                      formik.setFieldValue('customer', e);
                    }}
                    onClose={() => {
                      setShowAddCustomer({
                        ...showAddCustomer,
                        customer: false,
                      });
                    }}
                  />
                ) : (
                  <SearchShowCustomer
                    key={'customer'}
                    customer={customer}
                    newValue={formik.values.customer}
                    name='customer'
                    setCustomer={(e: any) =>
                      formik.setFieldValue('customer', e)
                    }
                    setShowAddCustomer={() => {
                      setShowAddCustomer({
                        ...showAddCustomer,
                        customer: true,
                      });
                    }}
                  />
                )}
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
                  {t('Purchasing Customer')}
                </Body2>

                {showAddCustomer.purchaseBy ? (
                  <AddNewCustomer
                    customerResultID={(e: any) => {
                      formik.setFieldValue('purchaseBy', e);
                    }}
                    onClose={() => {
                      setShowAddCustomer({
                        ...showAddCustomer,
                        purchaseBy: false,
                      });
                    }}
                  />
                ) : (
                  <SearchShowCustomer
                    key={'purchaseby'}
                    customer={purchaseBy}
                    value={formik.values.purchaseBy}
                    newValue={formik.values.purchaseBy}
                    name='purchaseBy'
                    setCustomer={(e: any) =>
                      formik.setFieldValue('purchaseBy', e)
                    }
                    setShowAddCustomer={() =>
                      setShowAddCustomer({
                        ...showAddCustomer,
                        purchaseBy: true,
                      })
                    }
                  />
                )}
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
                  {t('Notes')}
                </Body2>
                <InputText
                  name='note'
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
                  {t('Cancel')}
                </Button>
                {props.Editing.showModal ? (
                  <Button sx={{ px: 4 }} variant='contained' type='submit'>
                    {t('Edit')}
                  </Button>
                ) : (
                  <Button sx={{ px: 4 }} variant='contained' type='submit'>
                    {t('Apply')}
                  </Button>
                )}
              </Box>
            </Grid>
          </form>
        </Box>
      </Drawer>
    </>
  );
};
interface newCustomer {
  firstName: string | undefined;
  lastName: string | undefined;
  day: string | undefined;
  month: string | undefined;
  year: string | undefined;
  email: string | undefined;
  phone: string | undefined;
  gender: string | undefined;
  country: string | undefined;
  address: string | undefined;
  reminderByEmail: boolean;
  reminderBySms: boolean;
  reminderByWhatsapp: boolean;
  allowOnlineBooking: boolean;
  referredBy: string | undefined;
}

const AddNewCustomer = (props: any) => {
  const createCustomer = useCreateCustomerShortCut();
  const setAlert = useSetAtom(alertAtom);

  const formikNewCustomer = useFormik<newCustomer>({
    initialValues: {
      firstName: undefined,
      lastName: undefined,
      day: undefined,
      month: undefined,
      year: undefined,
      email: undefined,
      phone: undefined,
      gender: undefined,
      country: undefined,
      address: undefined,
      reminderByEmail: false,
      reminderBySms: false,
      reminderByWhatsapp: false,
      allowOnlineBooking: false,
      referredBy: undefined,
    },

    onSubmit: async (values) => {
      try {
        const result = await createCustomerShortCut({
          ...values,
          birthday:
            String(values?.day) + String(values?.month) + String(values?.year),
          phone: parsePhoneNumber(String(values.phone)),
        });

        if (result) {
          props.customerResultID(String(result.id || ''));
          props.onClose();
        }
      } catch (error: any) {
        console.error(error.response.data.error);
        setAlert({
          open: true,
          message: String(error.response.data.error),
          severity: 'error',
        });
      }
    },

    // validationSchema: customerSchema,
  });
  return (
    <>
      {/* <Subtitle2 className=''>New Custumer </Subtitle2> */}
      <form>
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
              First Name
            </Body2>

            <InputText
              name='firstName'
              value={formikNewCustomer.values.firstName}
              onChange={formikNewCustomer.handleChange}
              size='small'
              placeholder='Enter First Name'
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
              Last Name
            </Body2>
            <InputText
              name='lastName'
              value={formikNewCustomer.values.lastName}
              onChange={formikNewCustomer.handleChange}
              size='small'
              placeholder='Enter Last Name'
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
              Email
            </Body2>
            <InputText
              name='email'
              value={formikNewCustomer.values.email}
              onChange={formikNewCustomer.handleChange}
              size='small'
              placeholder='Enter Email'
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
              Phone Number
            </Body2>
            <MuiTelInput
              defaultCountry='AE'
              sx={{
                '& .MuiButtonBase-root': {
                  border: 'none',
                  backgroundColor: 'inherit',
                  borderRadius: 0,
                  '&:hover': {
                    backgroundColor: 'transparent',
                  },
                },
              }}
              size='small'
              // label='phone Number'
              value={formikNewCustomer.values.phone}
              name='phone'
              id='phone'
              onChange={(value) =>
                formikNewCustomer.setFieldValue('phone', value)
              }
              // onBlur={formikNewCustomer.handleBlur}
              placeholder='Enter Phone Number'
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
              referredBy
            </Body2>
            <InputText
              name='referredBy'
              value={formikNewCustomer.values.referredBy}
              onChange={formikNewCustomer.handleChange}
              size='small'
              placeholder='referred By'
            />
          </Grid>

          <Box
            mt={0}
            sx={{
              display: 'flex',
              justifyContent: 'end',
              gap: 2,
              py: 4,
            }}
          >
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                formikNewCustomer.submitForm();
              }}
            >
              Create
            </Button>
          </Box>
        </Grid>
      </form>
    </>
  );
};
