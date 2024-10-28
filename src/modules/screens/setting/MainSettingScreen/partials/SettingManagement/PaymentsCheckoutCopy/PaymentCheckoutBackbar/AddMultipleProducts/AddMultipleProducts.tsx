import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { searchBackBarProductResult } from 'apis/settings/backbar/backBarApi';
import { useSearchBackBarProduct } from 'apis/settings/backbar/useBackBar';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Box,
  CheckBox,
  Divider,
  Grid,
  InputText,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg, SearchSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
  setData: any;
}

export const AddMultipleProductModal: React.FunctionComponent<
  MyComponentProps
> = ({ open, onClose, setData }) => {
  const [page, setPage] = useState(1);
  const [itemCount, setItemCount] = useState<number | undefined>(2);
  const [query, setQuery] = useState('');
  const { data: BackBarProduct, isLoading } = useSearchBackBarProduct(
    String(query),
    page,
    itemCount
  );
  const [productList, setProductList] = useState<
    searchBackBarProductResult['results']
  >([]);
  const [productListSelected, setProductListSelected] = useState<
    searchBackBarProductResult['results']
  >([]);
  const { t } = useTranslation();
  useEffect(() => {
    if (BackBarProduct) {
      setProductList((prevProductList) => {
        // const temp = prevProductList.filter(product => product.checked);
        let newValue;
        if (query === '') {
          if (page === 1) {
            newValue = BackBarProduct.results;
          } else {
            newValue = [...prevProductList, ...BackBarProduct.results];
          }
        } else {
          newValue = BackBarProduct.results;
        }
        // console.log(newValue)
        return [...productListSelected, ...newValue].filter(
          (item, index, self) =>
            index === self.findIndex((t) => t.id === item.id)
        );
      });
    }
  }, [BackBarProduct]);

  useEffect(() => {
    if (query !== '') {
      setItemCount(undefined);
      setPage(1);
    } else {
      setItemCount(5);
    }
  }, [query]);

  const updateCheckedStatus = (id: string) => {
    const updatedList = productList.map((product) =>
      product.id === id ? { ...product, checked: !product.checked } : product
    );

    const selected = [
      ...updatedList
        .filter((product) => product.checked === true)
        .filter(
          (item, index, self) =>
            index === self.findIndex((t) => t.id === item.id)
        ),
    ];

    setProductListSelected(selected);
    setProductList(updatedList);
  };

  // useEffect(() => {
  //   console.log({ productListSelected })
  // }, [productListSelected])
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 800,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={onClose}
          >
            <CloseSvg
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            />
          </Grid>
          <Typography
            mt={1}
            id='transition-modal-title'
            variant='h6'
            component='h2'
            fontSize={20}
            fontWeight={600}
          >
            {t('Add Product')}
          </Typography>
          <Grid mt={2} container justifyContent='space-around'>
            <Grid
              item
              lg={12}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <InputText
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                size='tiny'
                sx={{
                  width: '368px',
                  '& .MuiInputBase-root': {
                    borderRadius: (theme) => theme.spacing(1.9),
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '8px 16px',
                    },
                  },
                }}
                placeholder={t('Search by name, category or brand')}
                InputProps={{
                  endAdornment: <SearchSvg />,
                }}
              />
            </Grid>
            <Grid item lg={12} mt={2}>
              <Box>
                <TableContainer component={Paper}>
                  <Table sx={{ border: 'none' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          #
                        </TableCell>
                        <TableCell
                          sx={{ minWidth:'100px',fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          {t('Product Name')}
                        </TableCell>
                        <TableCell
                          sx={{  minWidth:'100px',fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          {t('Category')}
                        </TableCell>
                        <TableCell
                          sx={{  minWidth:'100px',fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          {t('Brand')}
                        </TableCell>
                        <TableCell
                          sx={{  minWidth:'100px',fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          {t('Business Cost')}
                        </TableCell>
                        <TableCell
                          sx={{  minWidth:'100px',fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          {t('QTY')}
                        </TableCell>

                        <TableCell
                          sx={{  minWidth:'100px',fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                        >
                          {t('Vat')}
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody
                      sx={{
                        height: '100px',
                        overflow: 'auto',
                        textAlign: 'center',
                      }}
                    >
                      {productList &&
                        productList?.map((info) => (
                          <TableRow
                            sx={{ border: 'none' }}
                            key={info.id + info.name}
                          >
                            <TableCell
                              sx={{
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                              }}
                            >
                              <CheckBox
                                onChange={() => updateCheckedStatus(info.id)}
                                checked={info.checked}
                              />
                            </TableCell>
                            <TableCell
                              sx={{
                                minWidth:'100px',
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                              }}
                            >
                              {info.name}
                            </TableCell>
                            <TableCell
                              sx={{
                                minWidth:'100px',
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                              }}
                            >
                              {info.categoryName}
                            </TableCell>
                            <TableCell
                              sx={{
                                minWidth:'100px',
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                              }}
                            >
                              {info.brand}
                            </TableCell>
                            <TableCell
                              sx={{
                                minWidth:'100px',
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                                // pl: 3,
                              }}
                            >
                              {info.businessCost}
                            </TableCell>
                            <TableCell
                              sx={{
                                minWidth:'100px',
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                              }}
                            >
                              {info.quantity}
                            </TableCell>

                            <TableCell
                              sx={{
                                minWidth:'100px',
                                fontSize: 13,
                                fontWeight: 500,
                                border: 'none',
                                p: 0,
                              }}
                            >
                              {info.vat}
                            </TableCell>
                          </TableRow>
                        ))}

                      {isLoading ? (
                        <TableRow sx={{ border: 'none' }} key={'moreLoad'}>
                          {' '}
                          <TableCell
                            colSpan={7}
                            onClick={() => {
                              setPage(page + 1);
                              setItemCount(5);
                            }}
                            sx={{ textAlign: 'center', border: 'none' }}
                          >
                            <Loading></Loading>
                          </TableCell>
                        </TableRow>
                      ) : (
                        BackBarProduct &&
                        itemCount &&
                        BackBarProduct?.lastPage > page &&
                        BackBarProduct.maxItemsCount / itemCount > page && (
                          <TableRow sx={{ border: 'none' }} key={'moreLoad'}>
                            <TableCell
                              colSpan={7}
                              onClick={() => {
                                setPage(page + 1);
                                setItemCount(5);
                              }}
                              sx={{ textAlign: 'center', border: 'none' }}
                            >
                              <Button sx={{ margin: '0 auto' }} variant='text'>
                                {' '}
                                {t('Load more')}
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Grid>

            <Grid item lg={12} mb={2} mt={2}>
              <Divider />
            </Grid>
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
              }}
            >
              <Button sx={{ mr: 1 }} variant='outlined' onClick={onClose}>
                {t('Cancel')}
              </Button>
              <Button
                sx={{ borderRadius: '5px !important' }}
                variant='contained'
                onClick={() => {
                  setData(productListSelected), onClose();
                }}
              >
                {t('Create')}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};
