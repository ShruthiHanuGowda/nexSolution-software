import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  MenuItem,
  Select,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useGetCustomerBalance } from 'apis/Customer/customerApi';
import { atom, useAtom } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { Balance } from '@flyksoft/modules/screens/customer/types';

interface AddBalanceModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  customerId: string;
}

export const customerBalanceAtom = atom<Balance>({
  amount: null,
  method: 'creditCard',
  type: 'payable',
});
const AddBalanceModal = ({
  open,
  onClose,
  customerId,
}: AddBalanceModalProps) => {
  const [customerBalance, setCustomerBalance] = useAtom(customerBalanceAtom);
  const [amount, setAmount] = useState(null);
  const theme = useTheme();
  const { t } = useTranslation();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const updateBalance = useGetCustomerBalance(customerId);

  const onSubmit = () => {
    updateBalance(customerBalance);
    setCustomerBalance({
      amount: null,
      method: 'creditCard',
      type: 'payable',
    });
    setAmount(null);
    onClose();
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={onClose}
      aria-labelledby='responsive-dialog-title'
      sx={{
        '& .MuiTypography-h6': {
          fontSize: '28px',
          fontWeight: 'bold',
        },
        '& .MuiPaper-root': {
          width: '600px',
          alignItems: 'center',
        },
        '& .MuiDialogContent-root': {
          width: '342px',
        },
      }}
    >
      <DialogTitle id='responsive-dialog-title'>Balance</DialogTitle>
      <DialogContent>
        <DialogContentText
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 600,
          }}
        >
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Paid Amount
            </Body2>

            <InputText
              type='number'
              inputProps={{
                min: 0,
              }}
              value={customerBalance?.amount}
              onChange={(e) => {
                setCustomerBalance({
                  ...customerBalance,
                  amount: Number(e.target.value),
                });
                setAmount(e.target.value);
              }}
              size='small'
              placeholder='Enter paid amount'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Method
            </Body2>

            <Select
              value={customerBalance?.method}
              onChange={(e) => {
                setCustomerBalance({
                  ...customerBalance,
                  method: e.target.value,
                });
              }}
              fullWidth
            >
              {[
                { value: 'creditCard', label: 'creditCard' },
                { value: 'cash', label: 'cash' },
                { value: 'cheque', label: 'cheque' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Type
            </Body2>

            <Select
              value={customerBalance?.type}
              onChange={(e) => {
                setCustomerBalance({
                  ...customerBalance,
                  type: e.target.value,
                });
              }}
              fullWidth
            >
              {[
                { value: 'payable', label: 'pay advance' },
                { value: 'receiveable', label: 'receiveable' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
          </Grid>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          autoFocus
          onClick={() => {
            onClose();
            setAmount(null);
            setCustomerBalance({
              amount: null,
              method: 'creditCard',
              type: 'payable',
            });
          }}
          variant='outlined'
          color='secondary'
        >
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          autoFocus
          variant='contained'
          color='primary'
          disabled={amount === null || amount <= 0}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddBalanceModal;
