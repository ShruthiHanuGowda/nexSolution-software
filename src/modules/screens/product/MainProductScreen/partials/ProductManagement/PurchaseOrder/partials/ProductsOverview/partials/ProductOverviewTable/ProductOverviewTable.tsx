import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Box } from '@mui/system';
import {
  useDeletePurchaseOrder,
  useGePurchaseOrderDetails,
  useGetPurchaseOrders,
  usePurchaseReorder,
} from 'apis/PurchaseOrder/PurchaseOrderApi';
import { formatDate } from 'helpers/date';
import { useAtom } from 'jotai';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';

import {
  Body2,
  ButtonBase,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { MoreDotsSvg } from '@flyksoft/icons/svg';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { ROUTES } from '@flyksoft/routes/router';

import { purchaseOrdersFilterAtom } from '../../../ProductTableAndFilter/partials';

import ProductOverViewPrinting from './ProductOverViewPrinting';

export const ProductOverviewTable = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [pageLoading, setPageLoading] = useState(false);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [reorderModal, setReorderModal] = useState<boolean>(false);
  const [emailModal, setEmailModal] = useState<boolean>(false);
  const [purchaseOrdersFilter, setPurchaseOrdersFiler] = useAtom(purchaseOrdersFilterAtom);
  const [selectedPurchase, setSelectedPurchase] = useState<string | undefined>();
  const { data: purchaseOrders, isLoading } = useGetPurchaseOrders(
    purchaseOrdersFilter?.vendorId,
    purchaseOrdersFilter?.poNumber,
    purchaseOrdersFilter?.status,
    purchaseOrdersFilter?.startDate,
    purchaseOrdersFilter?.endDate,
    purchaseOrdersFilter?.page ?? 1,
    purchaseOrdersFilter?.itemCount ?? 10,

  );
  const purchaseReorder = usePurchaseReorder();

  const deletePurchasePrder = useDeletePurchaseOrder();
  const componentRefPrint = useRef(null);
  const [componentRefPrintid, setcomponentRefPrintid] = useState();
  const { data: purchaseOrdersDetails, refetch: purchaseOrdersDetailsrefetch } =
    useGePurchaseOrderDetails(componentRefPrintid ? componentRefPrintid : '');
  const handlePrint = useReactToPrint({
    content: () => componentRefPrint.current,
    documentTitle: 'Print This Document',
    onBeforePrint: () => {
      console.log('before printing...', componentRefPrintid),
        setPageLoading(true);
    },
    onAfterPrint: () => {
      console.log('after printing...');
      setcomponentRefPrintid(undefined), setPageLoading(false);
    },
    removeAfterPrint: true,
  });
  const readyPrint = async () => {
    handlePrint();
  };
  useEffect(() => {
    if (purchaseOrdersDetails) {
      readyPrint();
    }
  }, [purchaseOrdersDetails]);
  useEffect(() => {
    if (componentRefPrintid) {
      purchaseOrdersDetailsrefetch();
    }
  }, [componentRefPrintid]);
  if (isLoading || pageLoading) {
    return <Loading />;
  }

  return (
    <>
      <TableContainer
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        }}
        component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              '& th': {
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              <TableCell>{t('PO')}</TableCell>
              <TableCell>{t('Date')}</TableCell>
              <TableCell>{t('Vendor')}</TableCell>
              <TableCell>{t('Status')}</TableCell>
              <TableCell>{t('Received')}</TableCell>
              <TableCell>{t('Total')}</TableCell>
              <TableCell>&nbsp;</TableCell>
            </TableRow>
          </TableHead>
          <TableBody
            sx={{
              backgroundColor: (theme) => theme.palette.grey[100],
              '& tr': {
                '& td': {
                  fontSize: '13px',
                },
              },
              '& th': {
                fontSize: '16px',
                fontWeight: '500',
                color: (theme) => theme.palette.common.black,
              },
              borderRadius: '0',
              '& tr:nth-of-type(odd)': {
                backgroundColor: (theme) => theme.palette.common.white,
              },
            }}
          >
            {purchaseOrders?.results?.map((row, i) => (
              <TableRow
                onClick={() =>
                  navigate(
                    `${ROUTES.PRODUCT_PURCHASE_CHECKOUT.main.href}/${row?.id}`
                  )
                }
                sx={{ cursor: 'pointer' }}
                key={row.id}
              >
                <TableCell scope='row'>{row?.number}</TableCell>
                <TableCell>{formatDate(row.orderDate)}&nbsp;</TableCell>
                <TableCell>{row?.vendor?.name}&nbsp;</TableCell>
                <TableCell>{row.status}&nbsp;</TableCell>
                <TableCell>{row.received}&nbsp;</TableCell>
                <TableCell>{row.total}&nbsp;</TableCell>
                <TableCell onClick={(event) => event.stopPropagation()}>
                  <PopupState variant='popover' popupId='demo-popup-menu'>
                    {(popupState) => (
                      <>
                        <ButtonBase
                          {...bindTrigger(popupState)}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            transform: 'rotate(90deg)',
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
                            onClick={() => {
                              navigate(
                                `${ROUTES.PRODUCT_PURCHASE_CHECKOUT.main.href}/${row?.id}`
                              );
                            }}
                          >
                            <Body2>{t('View')}</Body2>
                          </MenuItem>
                          <MenuItem
                            sx={{ gap: 1, py: 1 }}
                            onClick={() => {
                              popupState.close();
                              navigate(
                                `${ROUTES.PRODUCT_PURCHASE_RECEIVED.main.href}/${row?.id}`
                              );
                            }}
                          >
                            <Body2>{t('Received')}</Body2>
                          </MenuItem>
                          <MenuItem
                            sx={{ gap: 1, py: 1 }}
                            onClick={() => {
                              setcomponentRefPrintid(row.id);
                            }}
                          >
                            <Body2>{t('Print')}</Body2>
                          </MenuItem>
                          <MenuItem
                            sx={{ gap: 1, py: 1 }}
                            onClick={() => {
                              setEmailModal(true);
                            }}
                          >
                            <Body2>{t('Email')}</Body2>
                          </MenuItem>
                          <MenuItem
                            sx={{ gap: 1, py: 1 }}
                            onClick={() => {
                              setSelectedPurchase(row?.id);
                              // setReorderModal(true);
                              navigate(
                                `${ROUTES.PRODUCT_REORDER_PURCHASE_ORDER.main.href}/${row?.id}`
                              );
                            }}
                          >
                            <Body2>{t('Reorder')}</Body2>
                          </MenuItem>
                          <MenuItem
                            sx={{ gap: 1, py: 1 }}
                            onClick={() => {
                              popupState.close();
                              setDeleteModal(true);
                              setSelectedPurchase(row?.id);
                            }}
                          >
                            <Body2>{t('Delete')}</Body2>
                          </MenuItem>
                        </Menu>
                      </>
                    )}
                  </PopupState>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <GetPermissionModal
          open={deleteModal}
          onPermission={() => {
            if (selectedPurchase) {
              deletePurchasePrder.mutate(selectedPurchase);
            }
            setDeleteModal(false);
          }}
          onCancelation={() => setDeleteModal(false)}
          onClose={() => setDeleteModal(false)}
          title='Delete Purchase Order'
          subtitle='Are you sure you want to delete this purchase order?'
          permButtonText='confirm'
        />
        <GetPermissionModal
          open={reorderModal}
          onPermission={() => {
            if (selectedPurchase) {
              purchaseReorder.mutate(selectedPurchase);
            }
            setReorderModal(false);
          }}
          onCancelation={() => setReorderModal(false)}
          onClose={() => setReorderModal(false)}
          title='Reorder Purchase Order'
          subtitle='Are you sure you want to reorder this purchase order?'
          permButtonText='Reorder'
        />
        <GetPermissionModal
          open={emailModal}
          onPermission={() => setEmailModal(false)}
          onCancelation={() => setEmailModal(false)}
          onClose={() => setEmailModal(false)}
          title='Send Email'
          subtitle='Are you sure you want to this order to be sent to your email?'
          permButtonText='Send'
        />
      </TableContainer>
      <Box style={{ display: 'none' }}>
        {
          <ProductOverViewPrinting
            ref={componentRefPrint}
            data={purchaseOrdersDetails}
          />
        }
      </Box>
      <Pagination
        sx={{
          mt: "20px",
          '& .MuiPaginationItem-previousNext ': {
            backgroundColor: '#FCFCFC !important',
          },
        }}
        size={'medium'}
        count={purchaseOrders?.lastPage ?? 1}
        defaultPage={purchaseOrders?.currentPage ?? 1}
        shape='rounded'
        onChange={(event, value) =>
          setPurchaseOrdersFiler({ ...purchaseOrdersFilter, page: value })
        }
      />
    </>
  );
};
