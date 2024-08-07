import { ButtonBase, Menu, Skeleton } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import {
  useDeletePurchaseOrder,
  useGePurchaseOrderDetails,
  usePurchaseOrderReceive,
  useSendPurchaseOrder,
  useUpdateSupplierReceiptNumberApi
} from 'apis/PurchaseOrder/PurchaseOrderApi';
import { formatEnglishDate } from 'helpers/date';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';

import { Subtitle3 } from '@flyksoft/design';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  Divider,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { DeleteSvg, DownloadSvg, MoreDotsSvg } from '@flyksoft/icons/svg';
import { GetPermissionModal } from '@flyksoft/modules/Components';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import { ROUTES } from '@flyksoft/routes/router';

import { useSetAtom } from 'jotai';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import { ProductPurchaseCheckoutModal } from '.';

export const ProductPurchaseCheckout = () => {
  const [modal, setModal] = useState<boolean>(false);
  const { id } = useParams();
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [receiveModal, setReceiveModal] = useState<boolean>(false);
  const { t } = useTranslation();
  const { isLoading, data: purchaseOrdersDetails } = useGePurchaseOrderDetails(id!);

  const [loading, setLoading] = useState<boolean>(false);
  const setError = useSetAtom(globalErrorAtom);
  const setSuccess = useSetAtom(globalSuccessAtom);
  const [receivedQuantity, setReceivedQuantity] = useState<{ id: string, receivedQuantity: number }[]>([]);
  const deletePurchaseOrder = useDeletePurchaseOrder();
  const sendPurchaseOrder = useSendPurchaseOrder();
  const updateSupplierReceiptNumberApi = useUpdateSupplierReceiptNumberApi();
  const purchaseOrderReceive = usePurchaseOrderReceive(id!);
  const [SupplierReceiptNumber, setSupplierReceiptNumber] = useState({
    showModal: false,
    value: '',
  });



  const printAreaRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({ content: () => printAreaRef.current });
  useEffect(() => {
    // Map purchaseOrdersDetails.products to an array of objects containing id and receivedQuantity
    const initialReceivedQuantity =
      purchaseOrdersDetails?.products?.map((product) => ({
        id: product.id,
        receivedQuantity: product.receivedQuantity,
      })) || [];
    setReceivedQuantity(initialReceivedQuantity);
    setSupplierReceiptNumber({
      ...SupplierReceiptNumber,
      value: purchaseOrdersDetails?.supplierReceiptNumber ?? ''
    });
  }, [purchaseOrdersDetails]);

  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <AlertModal
        body={'Are you sure to save Supplier Receipt Number?'}
        title={'Supplier Receipt Number'}
        submitText={'save'}
        cancelText={'cancel'}
        onSubmit={async () => {
          try {
            setLoading(true);

            updateSupplierReceiptNumberApi.mutate(
              {
                id: String(id),
                supplierReceiptNumber: SupplierReceiptNumber.value
              },
              {
                onSuccess: () => {
                  setLoading(false);
                  setSuccess('Updated successfully');
                },
                onError: (e: any) => {
                  setLoading(false);
                  setError(e.message);
                  setSupplierReceiptNumber({ value: purchaseOrdersDetails?.supplierReceiptNumber ?? '', showModal: false });
                }
              }
            );

            setSupplierReceiptNumber({
              ...SupplierReceiptNumber,
              showModal: false,
            });

          } catch (error: any) {
            console.log(error.message);
            setLoading(false);

          }
        }}
        onCancel={() =>
          setSupplierReceiptNumber({
            ...SupplierReceiptNumber,
            showModal: false,
          })
        }
        isOpen={SupplierReceiptNumber.showModal}
        onClose={() =>
          setSupplierReceiptNumber({
            ...SupplierReceiptNumber,
            showModal: false,
          })
        }
      ></AlertModal>
      <Grid
        ref={printAreaRef}
        container
        mr={25}
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          maxWidth: '100% !important',
          '@media print': {
            '& #supplier': {
              display: 'none',
            },
            '& #moreButton': {
              display: 'none',
            },
          },
        }}
        direction='column'
        m={2}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <Box>
            <Grid item mb={2}>
              <Body1 ml={2} fontSize={20} fontWeight={500}>
                {
                  isLoading ?
                    <Skeleton variant='text' width={'100px'} />
                    : "PO #" + purchaseOrdersDetails?.number
                }

              </Body1>
            </Grid>
            <Grid item>
              <Body2 ml={2} fontSize={16} fontWeight={500}>
                {
                  isLoading ?
                    <Skeleton variant='text' width={'100px'} />
                    : formatEnglishDate(purchaseOrdersDetails?.orderDate as string)
                }

              </Body2>
            </Grid>
          </Box>
          <Box id='supplier'>
            {/* <Body2>Supplier Receipt Number</Body2> */}
            <InputText
              value={SupplierReceiptNumber.value}
              onChange={(e) =>
                setSupplierReceiptNumber({
                  ...SupplierReceiptNumber,
                  value: e.target.value,
                })
              }
              size='tiny'
              sx={{
                width: '368px',
                mr: 1,
                '& .MuiInputBase-root': {
                  borderRadius: (theme) => theme.spacing(1),
                  backgroundColor: (theme) => theme.palette.background.paper,
                  boxShadow: (theme) => theme.shadows[11],
                  '& input ': {
                    padding: '8px 16px',
                  },
                },
              }}
              placeholder={t('Supplier Receipt Number')}
            />
            <Button
              loading={loading}
              sx={{ borderRadius: '5px !important', px: 5 }}
              variant='contained'
              onClick={() => {
                setSupplierReceiptNumber({
                  ...SupplierReceiptNumber,
                  showModal: true,
                });
              }}
            >
              {t('Save')}
            </Button>
          </Box>
          <ButtonBase onClick={(event) => event.stopPropagation()}>
            <PopupState variant='popover' popupId='demo-popup-menu'>
              {(popupState) => (
                <>
                  <ButtonBase
                    {...bindTrigger(popupState)}
                    id='moreButton'
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <MoreDotsSvg color='primary' />
                  </ButtonBase>
                  <Menu
                    slotProps={{
                      paper: {
                        sx: {
                          border: (theme) =>
                            `1px solid ${theme.palette.grey[400]}`,
                          boxShadow: (theme) => theme.shadows[14],
                          borderRadius: (theme) => theme.spacing(1.2),
                        },
                      },
                    }}
                    {...bindMenu(popupState)}
                  >

                    <MenuItem
                      sx={{ gap: 1, py: 1 }}
                      onClick={() => setDeleteModal(true)}
                    >
                      <DeleteSvg style={{ width: 15, height: 15 }} />
                      <Subtitle3>{t('Delete')}</Subtitle3>
                    </MenuItem>
                    <MenuItem sx={{ gap: 1, py: 1 }} onClick={handlePrint}>
                      <DownloadSvg style={{ width: 15, height: 15 }} />
                      <Subtitle3>{t('Print')}</Subtitle3>
                    </MenuItem>
                  </Menu>
                </>
              )}
            </PopupState>
          </ButtonBase>
        </Box>
        <Grid
          ml={2}
          item
          mt={10}
          sx={{ display: 'flex', justifyContent: 'start' }}
        >
          <Grid mr={30}>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              {t('Vendor')}
            </Body2>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.vendor?.name
              }

            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.vendor?.address
              }

            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.vendor?.email
              }

            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.vendor?.phone
              }

            </Body1>
          </Grid>
          <Grid>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              {t('Ship to')}
            </Body2>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.recipientAddress?.name
              }
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.recipientAddress?.address
              }

            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.recipientAddress?.email
              }

            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              {
                isLoading ?
                  <Skeleton variant='text' width={'100px'} />
                  : purchaseOrdersDetails?.recipientAddress?.phone
              }

            </Body1>
          </Grid>
        </Grid>
        <Grid item mt={4}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label='simple table'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Barcode')}
                  </TableCell>

                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Brand')}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Product Name')}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Order QTY')}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Received')}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Price')}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Vat')}&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    {t('Total')}&nbsp;
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell
                      component='th'
                      sx={{ fontWeight: 600, fontSize: 14 }}
                      scope='row'
                      align='center'
                    >
                      <Skeleton variant='rectangular' width={"100%"} />
                    </TableCell>
                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>
                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>
                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>

                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>
                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>
                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>
                    <TableCell align='center'><Skeleton variant='rectangular' width={"100%"} /></TableCell>

                  </TableRow>
                )}
                {purchaseOrdersDetails?.products?.map((row, index) => (
                  <TableRow
                    key={row.id}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell
                      component='th'
                      sx={{ fontWeight: 600, fontSize: 14 }}
                      scope='row'
                      align='center'
                    >
                      {row.barcode}
                    </TableCell>
                    <TableCell align='center'>{row.brand}</TableCell>
                    <TableCell align='center'>{row.name}</TableCell>
                    <TableCell align='center'>{row.quantity}</TableCell>
                    {location.pathname.includes('purchase-received') ? (
                      <TableCell align='center'>
                        <InputText
                          type='number'
                          inputProps={{
                            min: 0,
                            max: row.quantity,
                            style: {
                              padding: '.3rem',
                              height: '30px',
                            },
                          }}
                          sx={{ width: '55px' }}
                          value={receivedQuantity[index]?.receivedQuantity}
                          onChange={(e) => {
                            const newReceivedQuantity = [...receivedQuantity];
                            newReceivedQuantity[index] = {
                              id: newReceivedQuantity[index].id,
                              receivedQuantity: Number(e.target.value),
                            };
                            setReceivedQuantity(newReceivedQuantity);
                          }}
                        />
                      </TableCell>
                    ) : (
                      <TableCell align='center'>
                        {row.receivedQuantity}
                      </TableCell>
                    )}
                    <TableCell align='center'>{row.price}</TableCell>
                    <TableCell align='center'>{row.vat}</TableCell>
                    <TableCell align='center'>{row.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
        <Divider />
        <Grid
          mt={2}
          sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}
        >
          {
            isLoading && (
              <>
                <Skeleton variant='text' width={"100px"} sx={{ mt: 1 }} />
                <Skeleton variant='text' width={"100px"} sx={{ mt: 1 }} />
                <Skeleton variant='text' width={"100px"} sx={{ mt: 1 }} />
              </>
            )
          }
          {
            !isLoading && (
              <>

                <Body2>
                  {t('Sub Total')}: {purchaseOrdersDetails?.currencyType}{' '}
                  {purchaseOrdersDetails?.subTotal}
                </Body2>
                <Body2 mt={2}>
                  {t('Vat')}: {purchaseOrdersDetails?.currencyType}{' '}
                  {purchaseOrdersDetails?.totalVat}
                </Body2>
                <Body2 mt={2} fontWeight={600}>
                  {t('Total')}: {purchaseOrdersDetails?.currencyType}{' '}
                  {purchaseOrdersDetails?.totalPrice}
                </Body2>
              </>
            )
          }

        </Grid>
      </Grid>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          pt: 1,
          justifyContent: 'end',
        }}
        mr={2}
        mt={1}
        mb={4}
      >
        <Button
          variant='outlined'
          sx={{ px: 4 }}
          onClick={() => navigate(ROUTES.PRODUCT_PURCHASE_ORDER.main.href)}
        >
          {t('View all PO')}
        </Button>
        <Button
          loading={loading}
          sx={{ borderRadius: '5px !important', px: 5 }}
          variant='contained'
          onClick={() => {
            // purchaseOrderReceive.mutate(receivedQuantity);
            if (location.pathname.includes('purchase-received')) {
              setReceiveModal(true);
            } else {
              setModal(true);
              // navigate(`${ROUTES.PRODUCT_PURCHASE_RECEIVED.main.href}/${id}`);
            }
          }}
        >
          {location.pathname.includes('purchase-received')
            ? // ||
            // location.pathname.includes('purchase-checkout')
            t('Received PO')
            : t('Send PO')}
        </Button>
      </Box>
      <ProductPurchaseCheckoutModal
        open={modal}
        onPermission={() => {
          if (location.pathname.includes('purchase-received')) {
            setLoading(true);
            purchaseOrderReceive.mutate(receivedQuantity, {
              onSuccess(data, variables, context) {
                setLoading(false);
              },
              onError: (e: any) => {
                setLoading(false);
              }
            });
          }
        }}
        onSendEmail={() => {
          setLoading(true);
          sendPurchaseOrder.mutate(purchaseOrdersDetails?.id!, {
            onSuccess(data, variables, context) {
              setLoading(false);
              setSuccess("Sent successfully");
            },
            onError: (e: any) => {
              setLoading(false);
              setError(e.message);
            }
          });
        }}
        onClose={() => setModal(false)}
        onPrint={handlePrint}
        title={`Purchase order PO#${purchaseOrdersDetails?.number}.`}
        subtitle={
          'Would you like to print the purchase order for your records?'
        }
        permButtonText={'Submit'}
      />
      <GetPermissionModal
        open={deleteModal}
        onPermission={() => {
          setLoading(true);
          deletePurchaseOrder.mutate(purchaseOrdersDetails?.id!, {
            onSuccess(data, variables, context) {
              setLoading(false);
            },
            onError: (e: any) => {
              setLoading(false);
            }
          });
          setDeleteModal(false);
          navigate(-1);
        }}
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title={`${t('Delete Purchase Order PO#')}${purchaseOrdersDetails?.number}`}
        subtitle={t('Are you sure you want to delete this purchase order?')}
        permButtonText={t('confirm')}
      />

      <AlertModal
        body={t(
          'Confirm to update received quantities? This action is irreversible.'
        )}
        title={`Receive Item`}
        isOpen={receiveModal}
        onClose={() => setReceiveModal(false)}
        onCancel={() => setReceiveModal(false)}
        onSubmit={() => {
          setLoading(true);
          purchaseOrderReceive.mutate(receivedQuantity, {
            onSuccess(data, variables, context) {
              setLoading(false);
            },
            onError: (e: any) => {
              setLoading(false);
            }
          });
        }}
        cancelText={t('Cancel')}
        submitText={t('Submit')}
      />
    </>
  );
};
