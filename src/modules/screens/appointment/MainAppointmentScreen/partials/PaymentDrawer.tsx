import { Button, IconButton, MenuItem, Typography } from '@mui/material';
import {
  useGetInvoiceDetail,
  useGetPayInformation,
  usePostInvoicePay,
} from 'apis/Invoice/invoiceApi';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, Divider, H5, InputText } from '@flyksoft/design/components';
import { ArrowLeft, MoreDotsSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { Menu } from '@mui/material';
import CustomerBalance from './PaymentButtons/CustomerBalance';
import GiftCardDetail from './PaymentButtons/GiftCardDetail';
import SelfDetail from './PaymentButtons/SelfDetail';
import UserPointDetail from './PaymentButtons/UserPointDetail';
import { WarningRemainingModal } from './PaymentButtons/WarningRemainingModal';
import { singleCheckoutDrawerAtom } from './SingleCheckoutDrawer';
import { checkoutDrawerAtom, checkoutDrawerInvoiceAtom } from './WaitListDrawer/CheckoutDrawer';

export const initialPaymentInfo = {
  amountToCharge: '',
  creditCard: '',
  giftCard: {
    id: '',
    balance: '',
  },
  cash: '',
  selfPayment: '',
  usedPoints: {
    points: 0,
    discount: 0,
  },
  paymentMethods: [] as { method: string; amount: number }[],
  total: '',
};
export const paymentDrawerAtom = atom('');
export const paymentAtom = atom(initialPaymentInfo);
export const PaymentDrawer = () => {
  const { t } = useTranslation();
  const [paymentMethods, setPaymentMethods] = useState<
    { method: string; value: 0 }[]
  >([]);
  const [openSelf, setOpenSelf] = useState(false);
  const [openWarning, setOpenWarning] = useState(false);
  const [userPoint, setUserPoint] = useState(false);
  const [paymentAnchorElement, setPaymentAnchorElement] = useState<{
    element?: HTMLElement;
    index?: number;
  }>({});
  const [giftCart, setGiftCart] = useState(false);
  const [customerBalance, setCustomerBalance] = useState(false);
  const [remainingBalance, setRemainingBalance] = useState<string>('');
  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const checkoutDrawerInvoice = useAtomValue(checkoutDrawerInvoiceAtom);
  const setCheckoutDrawer = useSetAtom(checkoutDrawerAtom);
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const setAlert = useSetAtom(alertAtom);
  const { data: invoiceDetails, isLoading } =
    useGetInvoiceDetail(paymentDrawer);
  const firstUpdate = useRef<boolean>(true);
  const setSingleCheckoutDrawer = useSetAtom(singleCheckoutDrawerAtom);
  const { data: payInformation } = useGetPayInformation();
  const [amountValue, setAmountValue] = useState(invoiceDetails?.grandTotal);

  const updatePayInfo = usePostInvoicePay(paymentDrawer);
  const filterNonEmptyValues = (obj) => {
    const newObj = { ...obj };
    if (!newObj.giftCard.id) {
      delete newObj.giftCard;
    }
    if (!newObj.usedPoints.points) {
      delete newObj.usedPoints;
    }
    for (const key in newObj) {
      if (newObj[key] === '') {
        delete newObj[key];
      }
    }
    return newObj;
  };

  const handlePostInfo = () => {
    // Filter out non-empty values from paymentInfo
    const filteredPaymentInfo = filterNonEmptyValues(paymentInfo);
    console.log("filteredPaymentInfo", filteredPaymentInfo)
    updatePayInfo.mutate(filteredPaymentInfo, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Invoice successfully posted!',
          severity: 'success',
        });
        setPaymentInfo(initialPaymentInfo);
        firstUpdate.current = false;
        setSingleCheckoutDrawer('');
      },
      onError() {
        firstUpdate.current = false;
      },
    });
  };

  useEffect(() => {
    if (invoiceDetails) {
      setPaymentInfo({
        ...paymentInfo,
        paymentMethods: [
          ...paymentInfo.paymentMethods,
          ...(invoiceDetails?.paymentHistory ?? []),
        ],
        total: invoiceDetails?.grandTotal,
      });
    }
  }, [invoiceDetails]);

  useEffect(() => {
    if (payInformation) {
      setPaymentMethods(
        payInformation?.payemntMethods?.map((item) => ({
          method: item,
          value: 0,
        }))
      );
    }
  }, [payInformation]);

  useEffect(() => {
    if (paymentInfo.total) {
      // Calculate the sum of the amounts in paymentInfo.paymentMethods
      const sumOfAmounts = paymentInfo.paymentMethods.reduce(
        (sum, method) => sum + Number(method.amount),
        0
      );

      setRemainingBalance(
        (
          Number(paymentInfo.total) -
          (sumOfAmounts +
            (Number(paymentInfo?.usedPoints?.discount) +
              Number(paymentInfo.giftCard.balance)))
        ).toFixed(2)
      );
    }

    if (!firstUpdate.current) {
      if (
        (remainingBalance != '' &&
          invoiceDetails?.grandTotal != null &&
          paymentInfo.total &&
          Number(remainingBalance) <= 0) ||
        Number(invoiceDetails?.grandTotal ?? '0') === 0
      ) {
        firstUpdate.current = true;
        handlePostInfo();
        return;
      }
    }

    if (
      (paymentInfo.total &&
        typeof remainingBalance === 'number' &&
        remainingBalance <= 0) ||
      Number(invoiceDetails?.grandTotal ?? '0') === 0
    ) {
      setOpenWarning(true);
    }
  }, [paymentInfo, remainingBalance]);

  useEffect(() => {
    if (remainingBalance) {
      setAmountValue(parseFloat(remainingBalance).toFixed(2));
    }
  }, [remainingBalance]);

  if (isLoading) return <Loading />;

  return (
    <>
      <WarningRemainingModal
        open={openWarning}
        onClose={() => setOpenWarning(false)}
        onConfirm={() => {
          setOpenWarning(false);
          handlePostInfo();
        }}
      />
      <Box
        sx={{
          borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
          borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
          boxShadow: (theme) => theme.shadows[9],
          backgroundColor: (theme) => theme.palette.background.paper,
          height: 'calc(100vh - 120px)',
          overflow: 'auto',
          position: 'absolute',
          top: 110,
          right: 22,
          zIndex: 100,
          width: 390,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '0 25px 25px 0',
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
            <ArrowLeft
              sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
              onClick={() => {
                setPaymentDrawer('');
                setCheckoutDrawer(checkoutDrawerInvoice)
              }}
            />
            <H5>{t('Payment')}</H5>
          </Box>
          <Divider />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                px: 3,
                py: 2,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  {t('Subtotal')}
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  {t(invoiceDetails?.currencyType!)} {invoiceDetails?.subTotal}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  justifyContent: 'space-between',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  {t('Vat')}
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                  {t(invoiceDetails?.currencyType!)} {invoiceDetails?.vatTotal}
                </Typography>
              </Box>
              {invoiceDetails?.tipTotal && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                    {t('Tip')}
                  </Typography>
                  <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                    {t(invoiceDetails?.currencyType)} {invoiceDetails?.tipTotal}
                  </Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {t('Total')}
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {t(invoiceDetails?.currencyType!)}{' '}
                  {invoiceDetails?.grandTotal}
                </Typography>
              </Box>
            </Box>
            <Divider />
            {(paymentInfo?.paymentMethods?.length > 0 ||
              (invoiceDetails?.paymentHistory ?? [])?.length > 0 ||
              paymentInfo.giftCard.balance ||
              paymentInfo.usedPoints.discount !== 0) && (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                      p: 3,
                    }}
                  >
                    <Menu
                      anchorEl={paymentAnchorElement.element}
                      keepMounted
                      open={Boolean(paymentAnchorElement.element)}
                      onClose={() => {
                        setPaymentAnchorElement({});
                      }}
                    >
                      <MenuItem
                        onClick={() => {
                          let newPaymentMethods = paymentInfo.paymentMethods;
                          newPaymentMethods.splice(
                            paymentAnchorElement.index!,
                            1
                          );
                          setPaymentInfo({
                            ...paymentInfo,
                            paymentMethods: newPaymentMethods,
                          });

                          const sumOfAmounts = newPaymentMethods.reduce(
                            (sum, method) => sum + Number(method.amount),
                            0
                          );

                          setAmountValue(
                            (
                              Number(paymentInfo.total) -
                              (sumOfAmounts +
                                (Number(paymentInfo?.usedPoints?.discount) +
                                  Number(paymentInfo.giftCard.balance)))
                            ).toString()
                          );

                          setPaymentAnchorElement({});
                        }}
                      >
                        {t('Reverse')}
                      </MenuItem>
                    </Menu>
                    {paymentInfo?.paymentMethods?.map((item, i) => (
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {item?.method}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '14px',
                            fontWeight: '500',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <IconButton
                            sx={{
                              width: '18px',
                              mx: 2,
                              color: '#ccc',
                              '&.MuiButtonBase-root': {
                                border: 'unset',
                                boxShadow: 'unset',
                              },
                            }}
                            onClick={(e) => {
                              setPaymentAnchorElement({
                                element: e.currentTarget,
                                index: i,
                              });
                            }}
                          >
                            <MoreDotsSvg
                              fontSize='small'
                              sx={{ width: '16px' }}
                            />
                          </IconButton>

                          {parseFloat(String(item?.amount)).toFixed(2)}
                        </Typography>
                      </Box>
                    ))}
                    {paymentInfo.usedPoints.discount !== 0 && (
                      <Box
                        sx={{ display: 'flex', justifyContent: 'space-between' }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {t('Use point discount')}
                        </Typography>
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {paymentInfo.usedPoints.discount}
                        </Typography>
                      </Box>
                    )}
                    {paymentInfo.giftCard.balance && (
                      <Box
                        sx={{ display: 'flex', justifyContent: 'space-between' }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {t('Gift card')}
                        </Typography>
                        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                          {paymentInfo.giftCard.balance}
                        </Typography>
                      </Box>
                    )}
                    {parseFloat(remainingBalance).toFixed(2) && (
                      <Box
                        sx={{ display: 'flex', justifyContent: 'space-between' }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                          {typeof remainingBalance === 'number' &&
                            remainingBalance <= 0
                            ? 'Change'
                            : 'Remaining Balance'}
                        </Typography>
                        <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                          {parseFloat(remainingBalance).toFixed(2)}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                  <Divider />
                </>
              )}
            <Box>
              {!(userPoint || customerBalance || giftCart) && (
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    p: 3,
                    alignItems: 'center',
                  }}
                >
                  <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
                    {t('Amount to charge')}
                  </Typography>
                  <InputText
                    type='number'
                    sx={{
                      width: '108px',
                      fontSize: '16px',
                      fontWeight: '500',
                      '& .MuiInputBase-root': {
                        width: '108px',
                        height: '30px',
                      },
                      '& .MuiInputBase-input': {
                        '&::-webkit-inner-spin-button': {
                          appearance: 'none',
                        },
                        '&::-webkit-outer-spin-button': {
                          appearance: 'none',
                        },
                        appearance: 'none',
                      },
                      appearance: 'none',
                    }}
                    value={amountValue}
                    onChange={(e) => setAmountValue(e.target.value)}
                  />
                </Box>
              )}
              {userPoint ? (
                <UserPointDetail
                  invoiceDetails={invoiceDetails}
                  onCancel={() => setUserPoint(false)}
                />
              ) : customerBalance ? (
                <CustomerBalance
                  balance={invoiceDetails?.customer?.balance}
                  remainingBalance={remainingBalance}
                  onCancel={() => setCustomerBalance(false)}
                  handlePostInfo={handlePostInfo}
                />
              ) : giftCart ? (
                <GiftCardDetail
                  onCancel={() => setGiftCart(false)}
                  customerId={invoiceDetails?.customer?.id}
                  handlePostInfo={handlePostInfo}
                  setAmountValue={setAmountValue}
                  amountValue={amountValue}
                  firstUpdate={firstUpdate}
                />
              ) : openSelf ? (
                <SelfDetail
                  onCancel={() => setOpenSelf(false)}
                  invoiceId={invoiceDetails?.id}
                  amountValue={amountValue}
                />
              ) : (
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1,
                    p: 3,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {!paymentInfo.usedPoints.points && (
                    <Button
                      sx={{
                        width: '160px',
                      }}
                      variant='contained'
                      onClick={() => setUserPoint(true)}
                    >
                      {t('Use Point')}
                    </Button>
                  )}
                  {!paymentInfo.selfPayment && (
                    <Button
                      sx={{ width: '160px' }}
                      variant='contained'
                      onClick={() => setOpenSelf(true)}
                    >
                      {t('Self Checkout')}
                    </Button>
                  )}
                  {paymentMethods?.map((item) => (
                    <Button
                      sx={{ width: '160px' }}
                      variant='contained'
                      onClick={() => {
                        if (Number(amountValue!) != 0) {
                          setPaymentMethods(
                            paymentMethods.filter((method) => method !== item)
                          );
                          setPaymentInfo({
                            ...paymentInfo,
                            [item.method]: amountValue,
                            paymentMethods: [
                              ...paymentInfo.paymentMethods,
                              {
                                method: item.method,
                                amount: Number(amountValue!),
                              },
                            ],
                          });
                        } else {
                          setPaymentInfo({
                            ...paymentInfo,
                          });
                        }
                        // Calculate the sum of the amounts in paymentInfo.paymentMethods
                        const sumOfAmounts = paymentInfo.paymentMethods.reduce(
                          (sum, method) => sum + Number(method.amount),
                          0
                        );

                        let totalRemaining =
                          Number(paymentInfo.total) -
                          (sumOfAmounts +
                            (Number(amountValue) +
                              Number(paymentInfo?.usedPoints?.discount) +
                              Number(paymentInfo.giftCard.balance)));
                        setAmountValue(totalRemaining.toString());

                        firstUpdate.current = false;
                      }}
                    >
                      {item.method}
                    </Button>
                  ))}
                  {/* {!paymentInfo.creditCard && ( */}
                  <Button
                    sx={{ width: '160px' }}
                    variant='contained'
                    onClick={() => {
                      if (Number(amountValue!) != 0) {
                        setPaymentInfo({
                          ...paymentInfo,
                          creditCard: amountValue!,
                          paymentMethods: [
                            ...paymentInfo.paymentMethods,
                            {
                              method: 'creditCard',
                              amount: Number(amountValue!),
                            },
                          ],
                        });
                      } else {
                        setPaymentInfo({
                          ...paymentInfo,
                        });
                      }
                      // Calculate the sum of the amounts in paymentInfo.paymentMethods
                      const sumOfAmounts = paymentInfo.paymentMethods.reduce(
                        (sum, method) => sum + Number(method.amount),
                        0
                      );

                      console.log("sumOfAmounts", sumOfAmounts)
                      console.log("amountValue", Number(amountValue))
                      console.log("discount", Number(paymentInfo?.usedPoints?.discount))
                      console.log("giftCard", paymentInfo.giftCard.balance)

                      let totalRemaining =
                        Number(paymentInfo.total) -
                        (sumOfAmounts +
                          (Number(amountValue) +
                            Number(paymentInfo?.usedPoints?.discount) +
                            Number(paymentInfo.giftCard.balance)));
                      setAmountValue(totalRemaining.toString());
                      console.log("totalRemaining", totalRemaining)
                      firstUpdate.current = false;
                    }}
                  >
                    {t('Credit Card')}
                  </Button>
                  {/* )} */}
                  {/* {!paymentInfo.cash && ( */}
                  <Button
                    sx={{ width: '160px' }}
                    variant='contained'
                    onClick={() => {
                      if (Number(amountValue!) != 0) {
                        setPaymentInfo({
                          ...paymentInfo,
                          cash: amountValue!,
                          paymentMethods: [
                            ...paymentInfo.paymentMethods,
                            { method: 'cash', amount: Number(amountValue!) },
                          ],
                        });
                      } else {
                        setPaymentInfo({
                          ...paymentInfo,
                        });
                      }
                      // Calculate the sum of the amounts in paymentInfo.paymentMethods
                      const sumOfAmounts = paymentInfo.paymentMethods.reduce(
                        (sum, method) => sum + Number(method.amount),
                        0
                      );

                      console.log("sumOfAmounts", sumOfAmounts)
                      console.log("amountValue", Number(amountValue))
                      console.log("discount", Number(paymentInfo?.usedPoints?.discount))
                      console.log("giftCard", paymentInfo.giftCard.balance)

                      let totalRemaining =
                        Number(paymentInfo.total) -
                        (sumOfAmounts +
                          (Number(amountValue) +
                            Number(paymentInfo?.usedPoints?.discount) +
                            Number(paymentInfo.giftCard.balance)));
                      setAmountValue(totalRemaining.toString());
                      console.log("totalRemaining", totalRemaining)
                      firstUpdate.current = false;
                    }}
                  >
                    {t('Cash')}
                  </Button>
                  {/* )} */}

                  {!paymentInfo.giftCard.balance && (
                    <Button
                      sx={{ width: '160px' }}
                      variant='contained'
                      onClick={() => setGiftCart(true)}
                    >
                      {t('Gift Card')}
                    </Button>
                  )}
                  <Button
                    sx={{ width: '160px', paddingInline: '10px' }}
                    variant='contained'
                    onClick={() => setCustomerBalance(true)}
                  >
                    {t('Customer Balance')}
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};