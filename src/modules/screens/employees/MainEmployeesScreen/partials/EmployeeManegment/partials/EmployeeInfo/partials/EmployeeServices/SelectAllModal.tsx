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
import {useEffect} from 'react'
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Select from '@mui/material/Select';
import { styled } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers';
import { useBatchEmployee } from 'apis/Employee/EmployeeApis';
import { atom } from 'jotai';
import { useForm } from "react-hook-form";

interface Props {
  open: boolean;
  onClose: () => void;
  EmployeeId: string;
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
  EmployeeId,
  items
}: Props) => {
  const { patchBatchEmployee, isLoading } = useBatchEmployee()

  const form = useForm<FormValue>({
    defaultValues: {
      employees: [EmployeeId],
      services: items?.map(item => item.id) || [],
      price: "",
      duration: "",
      // finishingTime: "",
      // processingTime: "",
      status: false,
      enableOnlineBooking: false
    },
  });

  const { register, handleSubmit, watch ,setValue} = form

  useEffect(() => {
    setValue('services', items?.map(item => item.id))
  }, [items])

  const onSubmit = (data: FormValue) => {
    patchBatchEmployee(data).then(res => {
      if (res.status) {
        onClose()
      }
    })
  };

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
            Services
          </Body2>
          <Select
            id="demo-multiple-checkbox"
            multiple
            value={watch('services')}
            {...register('services')}
            renderValue={(selected) => items.filter(item => selected.includes(item.id)).map(item => item.label).join(", ")}
            placeholder='Hair, massage'
            fullWidth
          >
            {items?.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                <Checkbox checked={watch('services')?.includes(item.id)} />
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
              size='small'
              type='number'
              {...register('duration', { valueAsNumber: true, })}
              fullWidth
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
              size='small'
              type='number'
              {...register('finishingTime', { valueAsNumber: true, })}
              fullWidth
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
              size='small'
              type='number'
              {...register('processingTime', { valueAsNumber: true, })}
              fullWidth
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
              Active Service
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
              loading={isLoading}
              disabled={isLoading}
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