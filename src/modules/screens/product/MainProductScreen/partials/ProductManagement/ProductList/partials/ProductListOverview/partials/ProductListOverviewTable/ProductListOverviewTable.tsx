import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useDeleteProduct, useGetProducts } from 'apis/Product/ProductApi';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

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
import { DeleteSvg, EditSvg, MoreDotsSvg } from '@flyksoft/icons/svg';
import { GetPermissionModal } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';

import { Skeleton } from '@mui/material';
import { useAtom } from 'jotai';
import { productQuerySearch } from '../../../ProductListTableAndFilter/partials';

export const ProductListOverviewTable = () => {
  const [selectedProduct, setSelectedProduct] = useState('');
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [productFilter, setProductFilter] = useAtom(productQuerySearch);
  const [debouncedQuery, setDebouncedQuery] = useState(productFilter?.query);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(productFilter?.query);
    }, 300);

    return () => clearTimeout(timer);
  }, [productFilter?.query]);


  const { data: products, isLoading } = useGetProducts(
    productFilter?.vendor,
    productFilter?.category,
    productFilter?.sortBy,
    debouncedQuery,
    productFilter?.page ?? 1,
    productFilter?.itemCount ?? 100
  );

  const [deleteModal, setDeleteModal] = useState<boolean>(false);

  const deleteProduct = useDeleteProduct();

  const handleDelete = () => {
    deleteProduct.mutate(selectedProduct);
    setDeleteModal(false);
  };


  return (
    <>
      <TableContainer sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
      }} component={Paper}>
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
              <TableCell>{t('Barcode')}</TableCell>
              <TableCell>{t('Name')}</TableCell>
              <TableCell>{t('Brand')}</TableCell>
              <TableCell>{t('Category')}</TableCell>
              <TableCell>{t('Price')}</TableCell>
              <TableCell>{t('QTY')}</TableCell>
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

            {
              isLoading && (
                <TableRow
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell><Skeleton variant='text' /></TableCell>
                  <TableCell><Skeleton variant='text' /></TableCell>
                  <TableCell><Skeleton variant='text' /></TableCell>
                  <TableCell><Skeleton variant='text' /></TableCell>
                  <TableCell><Skeleton variant='text' /></TableCell>
                  <TableCell><Skeleton variant='text' /></TableCell>
                  <TableCell><Skeleton variant='text' /></TableCell>
                </TableRow>
              )
            }
            {products?.results?.map((row, i) => (
              <TableRow
                onClick={() =>
                  navigate(`${ROUTES.PRODUCT_DETAILS.main.href}/${row?.id}`)
                }
                sx={{ cursor: 'pointer' }}
                key={row.id}
              >
                <TableCell scope='row'>{row.barcode}&nbsp;</TableCell>
                <TableCell>{row.name}&nbsp;</TableCell>
                <TableCell>{row.brand}&nbsp;</TableCell>
                <TableCell>{row.category}&nbsp;</TableCell>
                <TableCell>{row.price}&nbsp;</TableCell>
                <TableCell>{row.quantity}&nbsp;</TableCell>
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
                            onClick={() =>
                              navigate(`${ROUTES.PRODUCT_DETAILS.main.href}/${row?.id}`)
                            }
                          >
                            <EditSvg style={{ width: 15, height: 15 }} />
                            <Body2>{t('Details/Edit')}</Body2>
                          </MenuItem>
                          <MenuItem
                            sx={{ gap: 1, py: 1 }}
                            onClick={() => {
                              setSelectedProduct(row?.id);
                              setDeleteModal(true);
                            }}
                          >
                            <DeleteSvg style={{ width: 15, height: 15 }} />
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
      </TableContainer>
      <Pagination
        sx={{
          '& .MuiPaginationItem-previousNext ': {
            backgroundColor: '#FCFCFC !important',
          },
          mt: "20px"
        }}
        size={'medium'}
        count={products?.lastPage}
        defaultPage={products?.currentPage}
        shape='rounded'
        onChange={(event, value) =>
          setProductFilter({ ...productFilter, page: value })
        }
      />
      <GetPermissionModal
        open={deleteModal}
        onPermission={handleDelete}
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title='Delete product?'
        subtitle='Are you sure you want to delete your products?'
        permButtonText='Delete'
      />
    </>
  );
};
