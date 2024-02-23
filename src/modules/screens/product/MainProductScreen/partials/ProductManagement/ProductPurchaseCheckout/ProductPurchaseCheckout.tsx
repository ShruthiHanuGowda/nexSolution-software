import React, { useState } from 'react';
import { useTheme } from '@mui/system';
import { Grid } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Table,
  TableBody,
  TableHead,
  TableCell,
  TableContainer,
  TableRow,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Paper } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Box } from '@flyksoft/design/components/importer';
import { useNavigate, useLocation } from 'react-router-dom';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { Divider } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { ROUTES } from '@flyksoft/routes/router';
import { ProductPurchaseCheckoutModal } from './partials/ProductPurchaseCheckoutModal';
import { NavigatePicSvg } from '@flyksoft/icons/svg/common/NavigatePicSvg';

function createData(
  Barcode: string,
  Brand: string,
  ProductName: string,
  OrderQTY: number,
  Received?: number,
  Price: string,
  Vat: string,
  total: string
) {
  return { Barcode, Brand, ProductName, OrderQTY, Received, Price, Vat, total };
}

const rows = [
  createData(
    '1258736019',
    'Ogx',
    'Shampoo',
    150,
    50,
    'AED 50.00',
    '5%',
    'AED 1000.00'
  ),
];
export const ProductPurchaseCheckout = () => {
  const [modal, setModal] = useState<boolean>(false);
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <>
      <Grid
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
        }}
        direction='column'
        m={2}
      >
        <Grid Item mb={2}>
          <Body1 ml={2} fontSize={20} fontWeight={500}>
            PO #1
          </Body1>
        </Grid>
        <Grid item>
          <Body2 ml={2} fontSize={16} fontWeight={500}>
            2/19/2024
          </Body2>
        </Grid>
        <Grid
          ml={2}
          Item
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
              Vendor
            </Body2>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              San Pick LLC
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              Dubai
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              example@gmail.com
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              +164565465
            </Body1>
          </Grid>
          <Grid>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              Ship to
            </Body2>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              Flyksoft
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              Dubai
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              flyksoft@gmail.com
            </Body1>
            <Body1 mb={2} fontSize={15} fontWeight={500}>
              +971552237236
            </Body1>
          </Grid>
        </Grid>
        <Grid Item mt={4}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label='simple table'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Barcode</TableCell>

                  <TableCell sx={{ fontWeight: 600 }} align='left'>
                    Brand
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Product Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='left'>
                    Order QTY
                  </TableCell>
                  {location.pathname.includes('purchase-received') && (
                    <TableCell sx={{ fontWeight: 600 }} align='left'>
                      Received
                    </TableCell>
                  )}
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Price
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Vat&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='right'>
                    Total&nbsp;
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.Barcode}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell
                      component='th'
                      sx={{ fontWeight: 600, fontSize: 14 }}
                      scope='row'
                    >
                      {row.Barcode}
                    </TableCell>
                    <TableCell align='left'>{row.Brand}</TableCell>
                    <TableCell align='left'>{row.ProductName}</TableCell>
                    <TableCell align='center'>{row.OrderQTY}</TableCell>
                    {location.pathname.includes('purchase-received') && (
                      <TableCell align='center'>
                        <InputText
                          inputProps={{
                            style: {
                              padding: '.3rem',
                              height: '30px',
                            },
                          }}
                          sx={{ width: '40px' }}
                          value={row.Received}
                        />
                      </TableCell>
                    )}
                    <TableCell align='center'>{row.Price}</TableCell>
                    <TableCell align='right'>{row.Vat}</TableCell>
                    <TableCell align='right'>{row.total}</TableCell>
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
          <Body2>Sub Total: AED 70.00</Body2>
          <Body2 mt={2}>Vat: AED 30.00</Body2>
          <Body2 mt={2} fontWeight={600}>
            Total: AED 1000.00
          </Body2>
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
        mt={10}
        mb={4}
      >
        <Button
          variant='outlined'
          sx={{ px: 4 }}
          onClick={() => navigate(ROUTES.PRODUCT_PURCHASE_ORDER.main.href)}
        >
          View all PO
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 5 }}
          variant='contained'
          onClick={() => setModal(true)}
        >
          Send PO
        </Button>
      </Box>
      <ProductPurchaseCheckoutModal
        open={modal}
        onPermission={() => console.log('')}
        onCancelation={() => console.log('')}
        onClose={() => setModal(false)}
        title={'Purchase order PO#1.'}
        subtitle={
          'Would you like to print the purchase order for your records?'
        }
        permButtonText={'save'}
      />
    </>
  );
};
