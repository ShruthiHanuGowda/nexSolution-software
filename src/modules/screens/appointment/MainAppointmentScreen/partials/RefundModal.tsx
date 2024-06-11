import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTheme } from '@emotion/react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useMediaQuery,
} from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useGetVendorProducts } from 'apis/Vendor/VendorApi';
import { useAtom } from 'jotai';

import {
  Box,
  CheckBox,
  Grid,
  InputText,
  Modal,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';
import { purchaseOrderAtom } from '@flyksoft/modules/screens/product/MainProductScreen/partials/ProductManagement/NewPurchaseOrder';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
}
const productList1 = [
  {
    serviceProduct: 'Haircut',
    employee: 'John Doe',
    qty: 1,
    price: 50,
    tax: 5,
    total: 55,
    cash: 55,
    balance: 0,
  },
  {
    serviceProduct: 'Shampoo',
    employee: 'Jane Smith',
    qty: 2,
    price: 20,
    tax: 4,
    total: 44,
    cash: 44,
    balance: 0,
  },
  {
    serviceProduct: 'Hair Color',
    employee: 'Alice Johnson',
    qty: 1,
    price: 100,
    tax: 10,
    total: 110,
    cash: 50,
    balance: 60,
  },
];
export const RefundModal: React.FunctionComponent<MyComponentProps> = ({
  open,
  onClose,
}) => {
  const [reason, setReason] = useState('');
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const { id } = useParams();
  const theme = useTheme();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const { data: vendorProducts } = useGetVendorProducts(id, page, query);

  const [productList, setProductList] = useState(productList1);

  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));

  useEffect(() => {
    if (vendorProducts) {
      setProductList(vendorProducts?.results);
    }
  }, [vendorProducts]);

  const handleCreate = () => {
    const newProductList = productList?.filter((item) => item.checked) || [];

    // Combine the existing products and new products into one array
    const combinedProducts = [
      ...(purchaseOrder.products || []),
      ...newProductList,
    ];

    // Create a new array that only includes unique products
    const uniqueProducts = Array.from(
      new Set(combinedProducts.map((product) => product.id))
    ).map((id) => combinedProducts.find((product) => product.id === id));

    setPurchaseOrder({
      ...purchaseOrder,
      products: uniqueProducts,
    });
    setProductList(vendorProducts?.results);
    onClose();
  };
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        setProductList([]);
        onClose();
      }}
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
            // alignItems: 'center',
            flexDirection: 'column',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose()}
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
            Refund
          </Typography>
          <Grid mt={2} container justifyContent='end'>
            <Grid item lg={12} mt={2}>
              <TableContainer component={Paper}>
                <Table sx={{ border: 'none' }}>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      ></TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Service/Product
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Employee
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Qty
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Price
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Tax
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Total
                      </TableCell>

                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Cash
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}
                      >
                        Balance
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {productList?.map((info, index) => (
                      <TableRow
                        sx={{
                          border: 'none',
                          backgroundColor:
                            index % 2 === 0 ? '#F7F7F9' : 'white',
                        }}
                        key={info.id}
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
                            onChange={() => checkBoxHandler(info.id)}
                            checked={info.checked}
                          />
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info.serviceProduct}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info.employee}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info.qty}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                            pl: 3,
                          }}
                        >
                          {info.price}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info?.tax}
                        </TableCell>

                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info.total}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info.cash}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {info.balance}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'end',
                    width: '100%',
                    mt: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    Total Refund: AED 00.00
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 500,
                      pb: '4px',
                    }}
                  >
                    Reason for Refund *
                  </Typography>
                  <InputText
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder='Enter your reason'
                    sx={{
                      '& .MuiInputBase-input': {
                        padding: '0px !important',
                        px: '8px !important',
                        height: '40px',
                      },
                    }}
                  />
                </Box>
              </TableContainer>
            </Grid>

            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                mt: 4,
              }}
            >
              <Button
                mr={2}
                sx={{ mr: 1 }}
                variant='outlined'
                onClick={() => onClose()}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important' }}
                variant='contained'
                onClick={handleCreate}
              >
                Create
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};
