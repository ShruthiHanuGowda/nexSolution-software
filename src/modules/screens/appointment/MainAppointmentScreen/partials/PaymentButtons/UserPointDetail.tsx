import { useState } from 'react';
import { Box, Button, Grid, MenuItem, Select, Typography } from '@mui/material';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';

import { paymentAtom } from '../PaymentDrawer';

const UserPointDetail = ({ onCancel, invoiceDetails }) => {
  const [point, setPoint] = useState();
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);

  console.log('point', point, paymentInfo);
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Your points
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          {invoiceDetails?.customer?.points}
        </Typography>
      </Box>
      {/* {invoiceDetails?.usePointsDiscounts?.map((item) => (
        <Typography
          sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
        >
          You can get {item?.discount}% discount for every {item?.points}{' '}
          points.
        </Typography>
      ))} */}
      <Grid item mt={3}>
        <Body2
          sx={{
            color: (theme) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Use Point
        </Body2>
        <Select
          sx={{
            '& .MuiSelect-select': {
              backgroundColor: '#F7F7F9',
              marginRight: 0,
            },
          }}
          name='currencyType'
          id='currencyType'
          value={point}
          onChange={(e) => {
            setPoint(e.target.value);
          }}
          renderValue={(selected) => `${selected?.points} points`}
          fullWidth
        >
          {invoiceDetails?.usePointsDiscounts?.map((item) => (
            <MenuItem value={item}>
              <Typography
                sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
              >
                You can get {item?.discount}% discount for every {item?.points}{' '}
                points.
              </Typography>
            </MenuItem>
          ))}
        </Select>
      </Grid>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Discount
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          {point?.discount}
        </Typography>
      </Box>
      <Grid marginTop={2} container justifyContent='end' gap={2}>
        <Button
          mr={1}
          sx={{ width: 126 }}
          variant='outlined'
          onClick={() => {
            onCancel();
            setPoint();
          }}
        >
          Cancel
        </Button>
        <Button
          sx={{ width: 126 }}
          variant='contained'
          disabled={!point}
          onClick={() => {
            setPaymentInfo({
              ...paymentInfo,
              usedPoints: point,
            });
            onCancel();
          }}
        >
          Pay
        </Button>
      </Grid>
    </Box>
  );
};

export default UserPointDetail;
