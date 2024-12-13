import {
  ButtonBase,
  MenuItem,
  Modal,
  Switch
} from '@flyksoft/design';
import { Body2, Button, InputText } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Balance } from '@flyksoft/modules/screens/customer/types';
import {
  Box,
  Grid
} from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Select from '@mui/material/Select';
import { styled } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers';

//Api imports
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import useHttp from 'hooks/useHttp';
import { atom, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { useForm } from "react-hook-form";

interface Props {
  open: boolean;
  onClose: () => void;
  ServiceId: string;
  items: { id: string, label: string }[]
}
type FormValue = {
  employees: string[],
  services: string[],
  status: boolean,
  price: string,
  duration: string,
  finishingTime: string,
  processingTime: string,
  enableOnlineBooking: boolean

}
export const customerBalanceAtom = atom<Balance>({
  amount: 0,
  method: 'creditCard',
  type: 'payable',
});

const AddBalanceModal = ({
  open,
  onClose,
  ServiceId,
  items
}: Props) => {
  const { sendRequest, loading } = useHttp()
  const setAlert = useSetAtom(alertAtom);


  const form = useForm<FormValue>({
    defaultValues: {
      employees: items?.map(item => item.id),
      services: [ServiceId],
      price: "",
      duration: "",
      // finishingTime: "",
      // processingTime: "",
      enableOnlineBooking: false,
      status: false
    },
  });

  const { register, handleSubmit, watch, setValue } = form

  useEffect(() => {
    setValue('employees', items?.map(item => item.id))
  }, [items])


  const onSubmit = (data: FormValue) => {
    sendRequest({ url: '/batchEdit/employeeServices', method: 'PATCH', body: data }, onSuccess)
    // patchBatchEmployee(data).then(res => {
    //   console.log('ccc', res)
    // })
  };

  const onSuccess = () => {
    onClose()
    setAlert({
      open: true,
      message: 'updated successfully!',
      severity: 'success',
    });
  }

  const handleCancel = () => {
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleCancel} // Use handleCancel on close

    >
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
        }}
      >
        <ButtonBase sx={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          paddingBottom: '20px'
        }}
          onClick={handleCancel}
        >
          <CloseSvg />
        </ButtonBase>
        <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%', marginTop: '30px' }}>
          <Body2
            sx={{
              color: theme => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Employees
          </Body2>
          <Select
            id="demo-multiple-checkbox"
            multiple
            value={watch('employees')}
            {...register('employees')}
            renderValue={(selected) => items?.filter(item => selected.includes(item.id)).map(item => item.label).join(", ")}
            placeholder='Hair, massage'
            fullWidth
          >
            {items?.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                <Checkbox checked={watch('employees')?.includes(item.id)} />
                <ListItemText primary={item.label} />
              </MenuItem>
            ))}
          </Select>
          <Grid item mb={2} mt={2}>
            <Body2
              sx={{
                color: theme => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Price
            </Body2>
            <InputText
              type='number'
              inputProps={{ min: 0 }}
              {...register('price', {
                valueAsNumber: true,
              })}
              size='small'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{ color: theme => theme.palette.text.primary, fontWeight: 600 }}
              mb={1}
            >
              Duration
            </Body2>
            <InputText
              type='number'
              inputProps={{ min: 0 }}
              {...register('duration', {
                valueAsNumber: true,
              })}
              size='small'
            />
          </Grid>
          {/* <Grid item mb={2}>
            <Body2
              sx={{ color: theme => theme.palette.text.primary, fontWeight: 600 }}
              mb={1}
            >
              Finishing Time
            </Body2>
            <InputText
              type='number'
              inputProps={{ min: 0 }}
              {...register('finishingTime', {
                valueAsNumber: true,
              })}
              size='small'
            />

          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{ color: theme => theme.palette.text.primary, fontWeight: 600 }}
              mb={1}
            >
              Processing Time
            </Body2>
            <InputText
              type='number'
              inputProps={{ min: 0 }}
              {...register('processingTime', {
                valueAsNumber: true,
              })}
              size='small'
            />

          </Grid> */}
          <Grid item mb={2}>
            <Body2
              sx={{
                color: theme => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Enable Online Booking
            </Body2>
            <Switch
              {...register('enableOnlineBooking')}
            />
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: theme => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Active Employee
            </Body2>
            <Switch
              {...register('status')}
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, gap: 2 }}>
            <Button
              onClick={handleCancel} // Use handleCancel for the cancel button
              variant='outlined'
              color='secondary'
              type="button"
            >
              Cancel
            </Button>
            <Button
              loading={loading}
              disabled={loading}
              variant='contained'
              color='primary'
              type="submit"
            >
              Confirm
            </Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
};

export default AddBalanceModal;


const StyledDatePicker = styled(DatePicker)({
  '& .MuiButtonBase-root': {
    border: 0,
    boxShadow: 'unset',
  },
});