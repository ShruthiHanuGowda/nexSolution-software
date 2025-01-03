import {
  ButtonBase,
  Modal,
  Switch
} from '@flyksoft/design';
import { Body2, Button } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Balance } from '@flyksoft/modules/screens/customer/types';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  Checkbox,
  Grid,
  ListItemText
} from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { DatePicker } from '@mui/x-date-pickers';
import { useBatchEmployee } from 'apis/Employee/EmployeeApis';
import { atom } from 'jotai';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from "react-hook-form";
import { useQueryClient } from 'react-query';

interface Props {
  open: boolean;
  onClose: () => void;
  EmployeeId: string;
  items: any
}
type FormValue = {
  employee: string,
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
  const [expanded, setExpanded] = useState(false)
  const queryClient = useQueryClient();

  const form = useForm<FormValue>({
    defaultValues: {
      employee: EmployeeId,
      services: [],
      // finishingTime: "",
      // processingTime: "",
      enableOnlineBooking: false
    },
  });

  const { register, handleSubmit, watch, setValue } = form


  useEffect(() => {
    if (items) {
      let activeItems = items?.map(item => item?.services)?.flat()
        .filter(item => item?.isActive)
        .map(item => item?.service?.id)
      setValue('services', activeItems)

      let enableOnlineBookingItems = items?.map(item => item?.services)?.flat()
        .filter(item => item?.enableOnlineBooking)
      setValue('enableOnlineBooking', Boolean(enableOnlineBookingItems?.length))
    }
  }, [items]);

  const onSubmit = (data: FormValue) => {
    patchBatchEmployee(data).then(res => {
      if (res.status) {
        onClose()
        queryClient.refetchQueries('employeeServicesQuery');
      }
    })
  };


  const handleCancel = () => {
    onClose();
  }

  const handleClick = useCallback((id: string) => {
    if (watch('services')?.includes(id)) {
      setValue('services', watch('services')?.filter(item => item !== id))
    } else {
      setValue('services', [...watch('services') ?? [], id])
    }
  }, [])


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
        <div>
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
            <Box sx={{
              height: '400px',
              overflowY: 'auto',
            }}>
              {items?.map(item => (
                <Accordion sx={{
                  border: 'none',
                }}
                  expanded={expanded === item?.categoryName}
                  onChange={() => setExpanded((state) => state !== item?.categoryName ? item?.categoryName : '')}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                    sx={{
                      padding: 0
                    }}
                  >
                    <Typography>{item?.categoryName}</Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{
                    padding: '0px 10px'
                  }}>
                    {item?.services?.map((service) =>
                      <Box onClick={() => handleClick(service?.service?.id)} key={service?.service?.id} sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                        cursor: "pointer"
                      }}>
                        <Checkbox
                          checked={watch('services')?.includes(service?.service?.id)}
                          aria-label={service?.service?.name} />
                        <ListItemText primary={service?.service?.name} />
                      </Box>
                    )}
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            <Grid item mb={2}>
              <Body2
                sx={{
                  color: theme => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
                mt={3}
              >
                Enable Online Booking
              </Body2>
              <Switch
                checked={watch('enableOnlineBooking')}
                {...register('enableOnlineBooking')}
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
        </div>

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