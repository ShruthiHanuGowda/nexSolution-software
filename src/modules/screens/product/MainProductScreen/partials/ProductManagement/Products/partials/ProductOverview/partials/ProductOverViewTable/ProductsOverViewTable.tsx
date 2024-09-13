import { useGetVendorDetails } from 'apis/Vendor/VendorApi';
import { getCurrentDate } from 'helpers/date';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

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
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import { purchaseOrderAtom } from '../../../../../NewPurchaseOrder';

export const ProductOverviewTable = () => {
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [prices, setPrices] = useState<number[]>([]);
  const [quantity, setQuantity] = useState<number[]>([]);
  const { id } = useParams();
  const [modal, setModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState({
    id: '',
    index: 0,
  });
  const { data: vendorDetails } = useGetVendorDetails(id!);
  useEffect(() => {
    const products = purchaseOrder?.products;
    let totalPrice = 0;
    let totalVat = 0;
    let totalSub = 0;

    if (products) {
      totalPrice = products.reduce(
        (sum, product) => sum + Number(product?.total || 0),
        0
      );
      totalVat = products.reduce(
        (sum, product) => sum + Number(product?.vatAmount || 0),
        0
      );
      totalSub = products.reduce(
        (sum, product) => sum + Number(product?.subtotal || 0),
        0
      );
    }

    setPurchaseOrder({
      ...purchaseOrder,
      subTotal: (Math.floor(totalSub * 100) / 100).toFixed(2),
      totalVat: (Math.floor(totalVat * 100) / 100).toFixed(2),
      totalPrice: (Math.floor(totalPrice * 100) / 100).toFixed(2),
    });
  }, [purchaseOrder?.products]);

  useEffect(() => {
    if (!purchaseOrder?.vendor && vendorDetails) {
      setPurchaseOrder({
        ...purchaseOrder,
        vendor: {
          address: '',
          email: '',
          phone: '',
          ...purchaseOrder.vendor,
          id: vendorDetails?.id,
          name: `${vendorDetails?.firstName} ${vendorDetails?.lastName}`,
        },
        orderDate: getCurrentDate(),
      });
    }
  }, [vendorDetails]);

  const handleDeleteItem = () => {
    const updatedProducts = purchaseOrder.products.filter(
      (product) => product.id !== selectedItem.id
    );

    setPurchaseOrder({
      ...purchaseOrder,
      products: updatedProducts,
    });
    setModal(false);

    // Reset the prices and quantity states
    const newPrices = [...prices];
    newPrices.splice(selectedItem.index, 1);
    setPrices(newPrices);

    const newQuantities = [...quantity];
    newQuantities.splice(selectedItem.index, 1);
    setQuantity(newQuantities);

    setModal(false);
  };
  return (
    <>
      <TableContainer component={Paper}>
        <Table size='small' sx={{ minWidth: 650 }} aria-label='simple table'>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, padding: '5px 2px' }}>
                ‌Barcode
              </TableCell>
              <TableCell
                sx={{ fontWeight: 600, padding: '5px 2px' }}
                align='center'
              >
                Brand
              </TableCell>
              <TableCell
                sx={{ fontWeight: 600, padding: '5px 2px' }}
                align='center'
              >
                Product Name&nbsp;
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
                      {row.barcode}&nbsp;
                    </Box>
                  </TableCell>
                  <TableCell sx={{ padding: '5px 2px' }} align='center'>
                    {row.brand}
                  </TableCell>
                  <TableCell sx={{ padding: '5px 2px' }} align='center'>
                    {row.name}
                  </TableCell>
                  <TableCell sx={{ padding: '5px 2px' }} align='center'>
                    <InputText
                      type='number'
                      inputProps={{
                        min: 0,
                        style: {
                          padding: '.3rem',
                          height: '30px',
                        },
                      }}
                      sx={{ width: '60px' }}
                      value={row.quantity}
                      onChange={(e) => {
                        const quantity = Number(e.target.value);
                        // Calculate the VAT and subtotal with the new quantity
                        const vatAmount =
                          row.unitPrice * quantity * (row.vat / 100);
                        const subtotal = row.unitPrice * quantity;

                        // Update the VAT, subtotal, and total in the purchaseOrder state
                        const updatedProducts = purchaseOrder.products.map(
                          (product) =>
                            product.id === row.id
                              ? {
                                  ...product,
                                  vatAmount,
                                  subtotal,
                                  total: vatAmount + subtotal,
                                  quantity: quantity,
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
                        min: 0,
                        step: 0.01,
                        style: {
                          padding: '.3rem',
                          height: '30px',
                        },
                      }}
                      sx={{
                        width: '100px',
                      }}
                      value={row.unitPrice}
                      onChange={(e) => {
                        const price = Number(
                          parseFloat(e.target.value).toFixed(2)
                        );
                        const vatAmount =
                          price * row.quantity * (row.vat / 100);
                        const subtotal = price * row.quantity;

                        const updatedProducts = purchaseOrder.products.map(
                          (product) =>
                            product.id === row.id
                              ? {
                                  ...product,
                                  vatAmount,
                                  subtotal,
                                  total: vatAmount + subtotal,
                                  unitPrice: price,
                                  price: price,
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
                    {typeof row.total === 'number' ? row.total.toFixed(2) : ''}
                  </TableCell>
                  <TableCell sx={{ padding: '5px 2px' }} align='center'>
                    {' '}
                    <TrashSvg
                      onClick={() => {
                        setSelectedItem({ id: row.id, index: index });
                        setModal(true);
                      }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <AlertModal
        body='Are you sure you want to proceed?'
        title={`Delete Item`}
        isOpen={modal}
        onClose={() => setModal(false)}
        onCancel={() => setModal(false)}
        onSubmit={handleDeleteItem}
        cancelText='Cancel'
        submitText='Delete'
      />
    </>
  );
};
