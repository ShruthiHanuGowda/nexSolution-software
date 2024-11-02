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
import { BASE_URL } from '@flyksoft/helpers/constants';
import { Balance } from '@flyksoft/modules/screens/customer/types';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useReactToPrint } from 'react-to-print';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { globalErrorAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import { AddBalancePrintCopy } from './AddBalancePrintCopy';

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
  const [printUpdatedData, setPrintUpdatedData] = useState<any>();

  // Create a print handler using the useReactToPrint hook
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    onAfterPrint: () => {
      console.log('Print complete');
    },
  });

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
        setSuccess("Successfully updated");

        // Fetch and set data for printing
        fetchBalanceData(customerBalance);
      },
      onError: (e: any) => {
        setLoading(false);
        setError(e.message);
      },
    });
  };

  const fetchBalanceData = async (customerBalance) => {
    try {
      const response = await fetch(`${BASE_URL}/customer/${customerId}/balance`, {
        method: 'PATCH', // Use PATCH method
        headers: {
          token: loginResponse?.accessToken as string,
          branchId: branchId as string,
          'Content-Type': 'application/json', // Set the content type
        },
        body: JSON.stringify(customerBalance), // Convert the data to JSON
      });

      // Check if the response is successful
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const updatedData = await response.json(); // Parse the JSON response
      console.log('Resource updated successfully:', updatedData);
      setPrintUpdatedData(updatedData); // Set the print data
    } catch (error) {
      console.error('Error updating resource:', error);
    }
  };

  // Effect to trigger print when printUpdatedData changes
  useEffect(() => {
    if (printUpdatedData) {
      console.log('Data ready for printing:', printUpdatedData);
      handlePrint();
    }
  }, [printUpdatedData]); // Trigger print on printUpdatedData change

  const handleCancel = () => {
    onClose();
    setAmount(0);
    setCustomerBalance({
      amount: 0,
      method: 'creditCard',
      type: 'payable',
    });
  }

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={handleCancel} // Use handleCancel on close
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
        <div style={{ display: 'none' }}>
          <AddBalancePrintCopy
            ref={printRef}
            amount={printUpdatedData?.historyInfo?.amount}
            method={printUpdatedData?.historyInfo?.method}
            type={printUpdatedData?.historyInfo?.type}
            userInfo={printUpdatedData?.historyInfo?.userInfo}
            date={printUpdatedData?.historyInfo?.date}
            time={printUpdatedData?.historyInfo?.time}
            currencyType={printUpdatedData?.historyInfo?.currencyType}
          />
        </div>
      </DialogContent>
      <DialogActions>
        <Button
          autoFocus
          onClick={handleCancel} // Use handleCancel for the cancel button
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
