import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetVendorDetails } from 'apis/Vendor/VendorApi';
import { useAtom } from 'jotai';

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

import { purchaseOrderAtom } from '../../../../../NewPurchaseOrder';

function createData(
  productName: string,
  businessCost: string,
  stock: number,
  QTY: number,
  price: string,
  vat: string,
  total: string
) {
  return { productName, businessCost, stock, QTY, price, vat, total };
}

export const ProductOverviewTable = () => {
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [prices, setPrices] = useState([]);
  const [quantity, setQuantity] = useState([]);
  const { id } = useParams();
  const { data: vendorDetails } = useGetVendorDetails(id, BRANCH_ID);
  console.log('purchaseOrder', purchaseOrder);

  useEffect(() => {
    const totalSum = purchaseOrder?.products?.reduce(
      (sum, product) => sum + (product?.total || 0),
      0
    );
    const totalVat = purchaseOrder?.products?.reduce(
      (sum, product) => sum + (product?.vatAmount || 0),
      0
    );
    const totalSub = purchaseOrder?.products?.reduce(
      (sum, product) => sum + (product?.subtotal || 0),
      0
    );
    setPurchaseOrder({
      ...purchaseOrder,
      totalReceivedPrice: totalSub,
      totalVat: totalVat,
      totalPrice: totalSum,
    });
  }, [purchaseOrder?.products]);
  useEffect(() => {
    if (!purchaseOrder?.vendor && vendorDetails) {
      setPurchaseOrder({
        ...purchaseOrder,
        vendor: {
          id: vendorDetails?.id,
          name: `${vendorDetails?.firstName} ${vendorDetails?.lastName}`,
        },
        orderDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      });
    }
  }, [vendorDetails]);
  return (
    <TableContainer component={Paper}>
      <Table size='small' sx={{ minWidth: 650 }} aria-label='simple table'>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 600, padding: '5px 2px' }}>
              Product Name
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Business Cost&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Stock&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              &nbsp;QTY
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Price&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Vat&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Total&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            ></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {purchaseOrder?.products?.map((row, index) => {
            const totalPrice = isNaN(
              prices[index] * quantity[index] +
                prices[index] * quantity[index] * (row.vat / 100)
            )
              ? 0
              : prices[index] * quantity[index] +
                prices[index] * quantity[index] * (row.vat / 100);
            return (
              <TableRow
                key={row.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell
                  component='th'
                  sx={{ fontWeight: 600, fontSize: 14, padding: '5px 2px' }}
                  scope='row'
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'start',
                      alignItems: 'center',
                      padding: '5px 2px',
                    }}
                  >
                    {row.name}&nbsp;
                  </Box>
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  {row.businessCost}
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  {row.quantity}
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  <InputText
                    type='number'
                    inputProps={{
                      style: {
                        padding: '.3rem',
                        height: '30px',
                      },
                    }}
                    sx={{ width: '60px' }}
                    value={quantity[index]}
                    onChange={(e) => {
                      const newQuantities = [...quantity];
                      newQuantities[index] = Number(e.target.value);

                      // Calculate the VAT and subtotal with the new quantity
                      const vatAmount =
                        prices[index] * newQuantities[index] * (row.vat / 100);
                      const subtotal = prices[index] * newQuantities[index];
                      setQuantity(newQuantities);

                      // Update the VAT, subtotal, and total in the purchaseOrder state
                      const updatedProducts = purchaseOrder.products.map(
                        (product) =>
                          product.id === row.id
                            ? {
                                ...product,
                                vatAmount,
                                subtotal,
                                total: vatAmount + subtotal,
                              }
                            : product
                      );
                      setPurchaseOrder({
                        ...purchaseOrder,
                        products: updatedProducts,
                      });
                    }}
                  />
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  <InputText
                    type='number'
                    inputProps={{
                      style: {
                        padding: '.3rem',
                        height: '30px',
                      },
                    }}
                    sx={{
                      width: '100px',
                    }}
                    value={prices[index]}
                    onChange={(e) => {
                      const newPrices = [...prices];
                      newPrices[index] = Number(e.target.value);

                      // Calculate the VAT and subtotal with the new price
                      const vatAmount =
                        newPrices[index] * quantity[index] * (row.vat / 100);
                      const subtotal = newPrices[index] * quantity[index];

                      setPrices(newPrices);

                      // Update the VAT, subtotal, and total in the purchaseOrder state
                      const updatedProducts = purchaseOrder.products.map(
                        (product) =>
                          product.id === row.id
                            ? {
                                ...product,
                                vatAmount,
                                subtotal,
                                total: vatAmount + subtotal,
                                price: newPrices[index],
                              }
                            : product
                      );
                      setPurchaseOrder({
                        ...purchaseOrder,
                        products: updatedProducts,
                      });
                    }}
                  />
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  {row.vat}
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  {totalPrice}
                </TableCell>
                <TableCell sx={{ padding: '5px 2px' }} align='center'>
                  {' '}
                  <TrashSvg
                    onClick={() => {
                      const updatedProducts = purchaseOrder.products.filter(
                        (product) => product.id !== row.id
                      );

                      setPurchaseOrder({
                        ...purchaseOrder,
                        products: updatedProducts,
                      });
                    }}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
