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
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Body2, Button, InputText } from '@flyksoft/design/components';
import { Balance } from '@flyksoft/modules/screens/customer/types';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import { AddBalancePrint } from './AddBalancePrint'; // Adjust the import path as necessary

interface AddBalanceModalProps {
  open: boolean;
  onClose: () => void;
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
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const printRef = useRef<HTMLDivElement>(null); // Ref for the print component

  const [printData, setPrintData]: any = useState({ amount: 0, method: 'creditCard', type: 'payable' });

  const onSubmit = () => {
    setLoading(true);
    updateBalance(customerBalance, {
      onSuccess: () => {
        setLoading(false);
        setCustomerBalance({
          amount: 0,
          method: 'creditCard',
          type: 'payable',
        });
        setAmount(0);
        onClose();
        setSuccess("Successfully updated");
        // Prepare print data
        setPrintData(customerBalance);
      },
      onError: (e: any) => {
        setLoading(false);
        setError(e.message);
      }
    });
  };

  const handlePrint = () => {
    if (printRef.current) {
      const printWindowWidth = 800;  // Desired print window width
      const printWindowHeight = 600;  // Desired print window height

      // Calculate the left and top position for centering
      const left = (window.innerWidth / 2) - (printWindowWidth / 2);
      const top = (window.innerHeight / 2) - (printWindowHeight / 2);

      const printWindow = window.open(
        '',
        '',
        `height=${printWindowHeight},width=${printWindowWidth},top=${top},left=${left}`
      );

      if (printWindow) {
        printWindow.document.write('<html><head><title>Print</title>');
        printWindow.document.write('<style>body{font-family: Arial, sans-serif;}</style>');
        printWindow.document.write('</head><body>');
        printWindow.document.write(printRef.current.innerHTML); // Get content from the ref
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  useEffect(() => {
    if (printData.amount > 0) { // Ensure there's data to print
      handlePrint();
    }
  }, [printData]); // Run handlePrint when printData changes

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={onClose}
      aria-labelledby='responsive-dialog-title'
      sx={{
        '& .MuiTypography-h6': { fontSize: '28px', fontWeight: 'bold' },
        '& .MuiPaper-root': { width: '600px', alignItems: 'center' },
        '& .MuiDialogContent-root': { width: '342px' },
      }}
    >
      <DialogTitle id='responsive-dialog-title'>Balance</DialogTitle>
      <DialogContent>
        <DialogContentText
          sx={{
            color: theme => theme.palette.text.secondary,
            fontWeight: 600,
          }}
        >
          <Grid item mb={2}>
            <Body2
              sx={{
                color: theme => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Paid Amount
            </Body2>
            <InputText
              type='number'
              inputProps={{ min: 0 }}
              value={amount}
              onChange={(e) => {
                const value = Number(e.target.value);
                setCustomerBalance({ ...customerBalance, amount: value });
                setAmount(value);
              }}
              size='small'
              placeholder='Enter paid amount'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{ color: theme => theme.palette.text.primary, fontWeight: 600 }}
              mb={1}
            >
              Method
            </Body2>
            <Select
              value={customerBalance.method}
              onChange={(e) => {
                setCustomerBalance({ ...customerBalance, method: e.target.value as ("creditCard" | "cash" | "cheque") });
              }}
              fullWidth
            >
              {[
                { value: 'creditCard', label: 'Credit Card' },
                { value: 'cash', label: 'Cash' },
                { value: 'cheque', label: 'Cheque' },
              ].map((i) => (
                <MenuItem key={i.value} value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{ color: theme => theme.palette.text.primary, fontWeight: 600 }}
              mb={1}
            >
              Type
            </Body2>
            <Select
              value={customerBalance.type}
              onChange={(e) => {
                setCustomerBalance({ ...customerBalance, type: e.target.value as ("payable" | "receiveable") });
              }}
              fullWidth
            >
              {[
                { value: 'payable', label: 'Pay Advance' },
                { value: 'receiveable', label: 'Receiveable' },
              ].map((i) => (
                <MenuItem key={i.value} value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
          </Grid>
        </DialogContentText>

        {/* Print component */}
        <div ref={printRef} style={{ display: 'none' }}>
          <AddBalancePrint
            amount={printData.amount}
            method={printData.method}
            type={printData.type}
          />
        </div>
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
          disabled={amount <= 0}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddBalanceModal;
