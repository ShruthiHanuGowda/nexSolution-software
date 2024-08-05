import {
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
import { atom, useAtom, useSetAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Body2, Button, InputText } from '@flyksoft/design/components';
import { Balance } from '@flyksoft/modules/screens/customer/types';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';

interface AddBalanceModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  customerId: string;
}

export const customerBalanceAtom = atom<Balance>({
  amount: 0,
  method: 'creditCard',
  type: 'payable',
});
const AddBalanceModal = ({
  open,
  onClose,
  customerId,
}: AddBalanceModalProps) => {
  const [customerBalance, setCustomerBalance] = useAtom(customerBalanceAtom);
  const [amount, setAmount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const theme = useTheme();
  const { t } = useTranslation();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const updateBalance = useGetCustomerBalance(customerId);
  const setError = useSetAtom(globalErrorAtom);
  const setSuccess = useSetAtom(globalSuccessAtom);

  const onSubmit = () => {
    setLoading(true);
    updateBalance(customerBalance, {
      onSuccess: () => {
        setLoading(false);
        setCustomerBalance({
          amount: null,
          method: 'creditCard',
          type: 'payable',
        });
        setAmount(0);
        onClose();
        setSuccess("Successfully updated");
      },
      onError: (e: any) => {
        setLoading(false);
        setError(e.message);
      }
    });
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
              value={amount}
              onChange={(e) => {
                setCustomerBalance({
                  ...customerBalance,
                  amount: Number(e.target.value),
                });
                setAmount(Number(e.target.value));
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
                  method: e.target.value as ("creditCard" | "cash" | "cheque"),
                });
              }}
              fullWidth
            >
              {[
                { value: 'creditCard', label: 'Credit Card' },
                { value: 'cash', label: 'Cash' },
                { value: 'cheque', label: 'Cheque' },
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
                  type: e.target.value as ("payable" | "receiveable"),
                });
              }}
              fullWidth
            >
              {[
                { value: 'payable', label: 'Pay Advance' },
                { value: 'receiveable', label: 'Receiveable' },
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
            setAmount(0);
            setCustomerBalance({
              amount: 0,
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
          loading={loading}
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
