import { useState } from 'react';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { formatDate, get24HourTimeFromISOString } from 'helpers/date';

import {
  Box,
  Grid,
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
import { CloseSvg } from '@flyksoft/icons/svg';

export const SendPrintModal = ({ open, onClose, invoiceDetails }) => {
  const [email, setEmail] = useState('');
  const handleApply = () => {};
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => {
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
            width: 607,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            zIndex: '100',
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

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '20px',
            }}
          >
            <Box
              sx={{
                width: '523px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#5546A0',
                borderRadius: '20px',
                color: '#fff',
                p: 3,
                mt: 4,
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography fontSize={10} fontWeight={400}>
                  INVOICE TO:
                </Typography>
                <Typography fontSize={14} fontWeight={600}>
                  {invoiceDetails?.customer?.firstName}{' '}
                  {invoiceDetails?.customer?.lastName}
                </Typography>
                <Typography fontSize={10} fontWeight={400}>
                  {invoiceDetails?.customer?.phone?.prefix}{' '}
                  {invoiceDetails?.customer?.phone?.number}
                </Typography>
                <Typography fontSize={10} fontWeight={400}>
                  {invoiceDetails?.customer?.address}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: '#FFFFFF',
                  color: '#101010',
                  borderRadius: '10px',
                  p: 1,
                }}
              >
                <Typography fontSize={10} fontWeight={400}>
                  Amount Due
                </Typography>
                <Typography fontSize={24} fontWeight={600}>
                  {invoiceDetails?.currencyType} {invoiceDetails?.grandTotal}
                </Typography>
                <Typography fontSize={10} fontWeight={400}>
                  {formatDate(invoiceDetails?.addedBy?.createdAt)}
                </Typography>
              </Box>
            </Box>
            <TableContainer component={Paper}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  borderRadius: '10px',
                  backgroundColor: '#EEEDF6',
                  py: 1,
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography fontSize={12} fontWeight={400} color='#808080'>
                    Invoice Number:
                  </Typography>
                  <Typography fontSize={12} fontWeight={600}>
                    #{invoiceDetails?.invoiceNumber}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography fontSize={12} fontWeight={400} color='#808080'>
                    Payment Method:
                  </Typography>
                  <Typography fontSize={12} fontWeight={600}>
                    {invoiceDetails?.paymentMethods?.map((item) => (
                      <span style={{ marginRight: '4px' }}>{item?.method}</span>
                    ))}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography fontSize={12} fontWeight={400} color='#808080'>
                    Time:
                  </Typography>
                  <Typography fontSize={12} fontWeight={600}>
                    {get24HourTimeFromISOString(
                      invoiceDetails?.addedBy?.createdAt
                    )}
                  </Typography>
                </Box>
              </Box>
              <Table aria-label='simple table'>
                <TableHead
                  sx={{
                    '& th': {
                      // backgroundColor: '#EEEDF6',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: '#808080',
                    },
                  }}
                >
                  <TableRow>
                    <TableCell>Description</TableCell>
                    <TableCell>QTY</TableCell>
                    <TableCell align='right'>Tip</TableCell>
                    <TableCell align='right'>Price</TableCell>
                    <TableCell align='right'>Vat</TableCell>
                    <TableCell align='right'>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody
                  sx={{
                    backgroundColor: (theme) => theme.palette.grey[100],
                    '& tr': {
                      '& td': {
                        fontSize: '14px',
                        fontWeight: '400',
                      },
                    },
                    '& th': {
                      fontSize: '16px',
                      fontWeight: '500',
                      color: (theme) => theme.palette.common.black,
                    },
                    borderRadius: '0',
                    '& tr:nth-of-type(even)': {
                      backgroundColor: (theme) => theme.palette.common.white,
                    },
                  }}
                >
                  {invoiceDetails?.services?.map((row) => (
                    <TableRow sx={{ cursor: 'pointer' }} key={row?.service?.id}>
                      <TableCell>{row?.service?.name}</TableCell>
                      <TableCell>{row.quantity}</TableCell>
                      <TableCell align='right'>{row.tip}</TableCell>
                      <TableCell align='right'>{row.actualPrice}</TableCell>
                      <TableCell align='right'>{row.vat}</TableCell>
                      <TableCell align='right'>{row.discountedPrice}</TableCell>
                    </TableRow>
                  ))}
                  {invoiceDetails?.products?.map((row) => (
                    <TableRow sx={{ cursor: 'pointer' }} key={row?.service?.id}>
                      <TableCell>{row?.product?.name}</TableCell>
                      <TableCell>{row.quantity}</TableCell>
                      <TableCell align='right'>
                        {row.tip ? row.tip : 0}
                      </TableCell>
                      <TableCell align='right'>{row.actualPrice}</TableCell>
                      <TableCell align='right'>{row.vat}</TableCell>
                      <TableCell align='right'>{row.discountedPrice}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderRadius: '10px',
                  backgroundColor: '#F7F7F9',
                  alignItems: 'center',
                  p: 2,
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography fontSize={12} fontWeight={400} color='#808080'>
                    Flyksoft
                  </Typography>
                  <Typography fontSize={12} fontWeight={600}>
                    www.flyksoft.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  {invoiceDetails?.paymentHistory?.length > 0 && (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1,
                      }}
                    >
                      {invoiceDetails?.paymentHistory?.map?.((item) => (
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                          }}
                        >
                          <Typography fontSize={10} fontWeight={400}>
                            {item?.method === 'creditCard'
                              ? 'Credit Card'
                              : item?.method === 'cash'
                                ? 'Cash'
                                : item?.method === 'giftcard'
                                  ? 'Gift Card'
                                  : item?.method}
                            :
                          </Typography>
                          <Typography fontSize={14} fontWeight={500}>
                            {invoiceDetails?.currencyType} {item?.amount}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                  <Box
                    sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography fontSize={10} fontWeight={400}>
                        Tip Total:
                      </Typography>
                      <Typography fontSize={14} fontWeight={500}>
                        {invoiceDetails?.currencyType}{' '}
                        {invoiceDetails?.tipTotal}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography fontSize={10} fontWeight={400}>
                        Vat Total:
                      </Typography>
                      <Typography fontSize={14} fontWeight={500}>
                        {invoiceDetails?.currencyType}{' '}
                        {invoiceDetails?.vatTotal}
                      </Typography>
                    </Box>
                  </Box>
                  <Box
                    sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography fontSize={10} fontWeight={400}>
                        Sub Total:
                      </Typography>
                      <Typography fontSize={14} fontWeight={500}>
                        {invoiceDetails?.currencyType}{' '}
                        {invoiceDetails?.subTotal}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Typography fontSize={10} fontWeight={500}>
                        Total Amount:
                      </Typography>
                      <Typography fontSize={16} fontWeight={600}>
                        {invoiceDetails?.currencyType}{' '}
                        {invoiceDetails?.grandTotal}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </TableContainer>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};
