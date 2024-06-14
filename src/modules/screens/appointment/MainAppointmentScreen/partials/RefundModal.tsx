import React, { useEffect, useState } from 'react';
import {
  Checkbox as CheckCheckBoxMUI,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { useApplyInvoiceRefund } from 'apis/Invoice/invoiceApi';

import { Box, Grid, InputText, Modal } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
  invoiceId: string;
  invoiceDetails: any;
}

export const RefundModal: React.FunctionComponent<MyComponentProps> = ({
  open,
  onClose,
  invoiceId,
  invoiceDetails,
}) => {
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState([]);
  const [cash, setCash] = useState([]);
  const [balance, setBalance] = useState([]);
  const [reason, setReason] = useState(' ');
  const [returnToStock, setReturnToStock] = useState(false);

  const [itemsList, setItemsList] = useState([]);
  const [totalRefundValue, setTotalRefundValue] = useState(0);
  const updateRefund = useApplyInvoiceRefund(invoiceId);
  useEffect(() => {
    if (invoiceDetails) {
      setItemsList([...invoiceDetails?.services, ...invoiceDetails?.products]);
    }
  }, [invoiceDetails]);
  useEffect(() => {
    setServices((prevServices) => {
      return prevServices.map((service) => {
        const index = itemsList.findIndex((item) => item.id === service.id);
        if (index !== -1) {
          const cashValue = cash[index] || 0;
          const balanceValue = balance[index] || 0;
          const quantityValue = quantity[index] || 1;
          return {
            ...service,
            cash: cashValue,
            balance: balanceValue,
            quantity: quantityValue,
          };
        } else {
          return service;
        }
      });
    });

    setProducts((prevProducts) => {
      return prevProducts.map((product) => {
        const index = itemsList.findIndex((item) => item.id === product.id);
        if (index !== -1) {
          const cashValue = cash[index] || 0;
          const balanceValue = balance[index] || 0;
          const quantityValue = quantity[index] || 1;
          return {
            ...product,
            cash: cashValue,
            balance: balanceValue,
            quantity: quantityValue,
          };
        } else {
          return product;
        }
      });
    });
  }, [quantity, cash, balance]);

  useEffect(() => {
    let totalRefund = 0;

    // Calculate total refund value
    // Sum up cash and balance for services
    services.forEach((service) => {
      totalRefund += service.cash;
      totalRefund += service.balance;
    });

    // Sum up cash and balance for products
    products.forEach((product) => {
      totalRefund += product.cash;
      totalRefund += product.balance;
    });

    // Now totalRefund contains the sum of cash and balance for all services and products
    setTotalRefundValue(totalRefund);
  }, [services, products]);

  const handleCreate = () => {
    updateRefund.mutate(
      {
        services: services,
        products: products,
        returnToStock: returnToStock,
        reason: reason,
      },
      {
        onSuccess: () => {
          onClose();
          setServices([]);
          setProducts([]);
          setCash([]);
          setBalance([]);
          setQuantity([]);
        },
      }
    );
  };
  const checkBoxHandler = (id, index) => {
    const item = itemsList.find((item) => item.id === id);
    if (item) {
      const isService = item.service !== undefined;
      const isProduct = item.product !== undefined;

      const cashValue = cash[index] || 0;
      const balanceValue = balance[index] || 0;
      const quantityValue = quantity[index] || 1;

      if (isService) {
        setServices((prevServices) => {
          const isItemChecked = prevServices.some(
            (service) => service.id === item.id
          );
          if (isItemChecked) {
            return prevServices.filter((service) => service.id !== item.id);
          } else {
            return [
              ...prevServices,
              {
                id: item.id,
                cash: cashValue,
                balance: balanceValue,
                quantity: quantityValue,
              },
            ];
          }
        });
      } else if (isProduct) {
        setProducts((prevProducts) => {
          const isItemChecked = prevProducts.some(
            (product) => product.id === item.id
          );
          if (isItemChecked) {
            return prevProducts.filter((product) => product.id !== item.id);
          } else {
            return [
              ...prevProducts,
              {
                id: item.id,
                cash: cashValue,
                balance: balanceValue,
                quantity: quantityValue,
              },
            ];
          }
        });
      }
    }
  };
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
        setItemsList([]);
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
            width: 1068,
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
                    {itemsList?.map((item, index) => (
                      <TableRow
                        sx={{
                          border: 'none',
                          backgroundColor:
                            index % 2 === 0 ? '#F7F7F9' : 'white',
                        }}
                        key={item.id}
                      >
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          <CheckCheckBoxMUI
                            sx={{
                              '& .MuiSvgIcon-root': {
                                width: '12px',
                                height: '12px',
                              },
                            }}
                            onChange={() => checkBoxHandler(item.id, index)}
                            checked={item.checked}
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
                          {item?.service?.name}
                          {item?.product?.name}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {item?.employee?.firstName} {item?.employee?.lastName}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          <InputText
                            type='number'
                            inputProps={{
                              min: 0,
                              style: {
                                padding: '.2rem',
                                fontSize: '12px',
                              },
                            }}
                            sx={{ width: '60px', my: '12px' }}
                            value={quantity[index]}
                            onChange={(e) => {
                              const newQuantities = [...quantity];
                              newQuantities[index] = Number(e.target.value);
                              setQuantity(newQuantities);
                            }}
                          />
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
                          {item.price}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {item?.vat}
                        </TableCell>

                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          {item.discountedPrice}
                        </TableCell>
                        <TableCell
                          sx={{
                            fontSize: 13,
                            fontWeight: 500,
                            border: 'none',
                            p: 0,
                          }}
                        >
                          <InputText
                            type='number'
                            inputProps={{
                              min: 0,
                              style: {
                                padding: '.2rem',
                                fontSize: '12px',
                              },
                            }}
                            sx={{ width: '101px', my: '12px' }}
                            value={cash[index]}
                            onChange={(e) => {
                              const newCash = [...cash];
                              newCash[index] = Number(e.target.value);
                              setCash(newCash);
                            }}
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
                          <InputText
                            type='number'
                            inputProps={{
                              min: 0,
                              style: {
                                padding: '.2rem',
                                fontSize: '12px',
                              },
                            }}
                            sx={{ width: '101px', my: '12px' }}
                            value={balance[index]}
                            onChange={(e) => {
                              const newBalance = [...balance];
                              newBalance[index] = Number(e.target.value);
                              setBalance(newBalance);
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    mt: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCheckBoxMUI
                      sx={{
                        '& .MuiSvgIcon-root': {
                          width: '12px',
                          height: '12px',
                        },
                      }}
                      value={returnToStock}
                      onChange={() => setReturnToStock(!returnToStock)}
                    />
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      Return to stock
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    Total Refund: {invoiceDetails?.currencyType}{' '}
                    {totalRefundValue}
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
                onClick={() => {
                  onClose();
                  setServices([]);
                  setProducts([]);
                  setCash([]);
                  setBalance([]);
                  setQuantity([]);
                }}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important' }}
                variant='contained'
                onClick={handleCreate}
                disabled={services.length + products.length === 0}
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
