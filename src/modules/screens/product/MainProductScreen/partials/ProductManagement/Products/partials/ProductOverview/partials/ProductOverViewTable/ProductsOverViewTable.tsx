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

export const ProductOverviewTable = () => {
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [prices, setPrices] = useState([]);
  const [quantity, setQuantity] = useState([]);
  const { id } = useParams();
  const { data: vendorDetails } = useGetVendorDetails(id, BRANCH_ID);
  console.log('purchaseOrder11', purchaseOrder);
  useEffect(() => {
    let totalSum = purchaseOrder?.products?.reduce(
      (sum, product) => sum + (product?.total || 0),
      0
    );
    let totalVat = purchaseOrder?.products?.reduce(
      (sum, product) => sum + (product?.vatAmount || 0),
      0
    );
    let totalSub = purchaseOrder?.products?.reduce(
      (sum, product) => sum + (product?.subtotal || 0),
      0
    );

    // Format totalSum, totalVat, and totalSub to two decimal places
    totalSum = isNaN(Number(totalSum?.toFixed(2)))
      ? 0
      : Number(totalSum?.toFixed(2));
    totalVat = isNaN(Number(totalVat?.toFixed(2)))
      ? 0
      : Number(totalSum?.toFixed(2));
    totalSub = isNaN(Number(totalSub?.toFixed(2)))
      ? 0
      : Number(totalSum?.toFixed(2));

    setPurchaseOrder({
      ...purchaseOrder,
      totalReceivedPrice: totalSub,
      totalVat: totalVat,
      totalPrice: totalSum,
    });
  }, [purchaseOrder?.products]);

  function formatDate(date) {
    const year = date.getFullYear();
    // getMonth() returns a zero-based month, so add 1 to get the correct month number
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  useEffect(() => {
    if (!purchaseOrder?.vendor && vendorDetails) {
      setPurchaseOrder({
        ...purchaseOrder,
        vendor: {
          id: vendorDetails?.id,
          name: `${vendorDetails?.firstName} ${vendorDetails?.lastName}`,
        },
        orderDate: formatDate(new Date()),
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
              : Number(
                  (
                    prices[index] * quantity[index] +
                    prices[index] * quantity[index] * (row.vat / 100)
                  ).toFixed(2)
                );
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
                      let vatAmount =
                        prices[index] * newQuantities[index] * (row.vat / 100);
                      let subtotal = prices[index] * newQuantities[index];

                      // Format vatAmount and subtotal to two decimal places
                      vatAmount = Number(vatAmount.toFixed(2));
                      subtotal = Number(subtotal.toFixed(2));

                      setQuantity(newQuantities);

                      // Update the VAT, subtotal, and total in the purchaseOrder state
                      const updatedProducts = purchaseOrder.products.map(
                        (product) =>
                          product.id === row.id
                            ? {
                                ...product,
                                vatAmount,
                                subtotal,
                                total: Number(
                                  (vatAmount + subtotal).toFixed(2)
                                ),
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
                      let vatAmount =
                        newPrices[index] * quantity[index] * (row.vat / 100);
                      let subtotal = newPrices[index] * quantity[index];

                      // Format vatAmount and subtotal to two decimal places
                      vatAmount = Number(vatAmount.toFixed(2));
                      subtotal = Number(subtotal.toFixed(2));

                      setPrices(newPrices);

                      // Update the VAT, subtotal, and total in the purchaseOrder state
                      const updatedProducts = purchaseOrder.products.map(
                        (product) =>
                          product.id === row.id
                            ? {
                                ...product,
                                vatAmount,
                                subtotal,
                                total: Number(
                                  (vatAmount + subtotal).toFixed(2)
                                ),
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
