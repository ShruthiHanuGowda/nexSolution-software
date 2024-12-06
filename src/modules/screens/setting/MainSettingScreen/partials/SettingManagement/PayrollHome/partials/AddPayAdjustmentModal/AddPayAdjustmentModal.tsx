import { Button, ButtonBase, Grid, Subtitle1 } from '@flyksoft/design';
import { Body2, Box, MenuItem, Select } from '@flyksoft/design/components';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { CloseSvg } from '@flyksoft/icons/svg';
import { styled } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers';
import { usePayAdjustment } from 'apis/Employee/EmployeeApis';
import { useForm } from 'react-hook-form';

const valueAdjustment: any = {
  'adjustment': 'Adjustment',
  'deduction': 'Deduction',
  'bonus': 'Bonus',
  'serviceCommission': 'service commission',
  'productCommissionn': 'Product commission',
  'tips': 'Tips',
  'reimbursement': 'Reimbursement',
}

export const AddPayAdjustmentModal = (props: {
  onClose: () => void;
  employee: string
}) => {
  
  const form = useForm<any>({
    defaultValues: {
      "date": "",
      "type": "adjustment",
      "employee": props.employee,
      "amount": "",
      "description": ""

    },
  });
  const { setAdjustment, isLoading } = usePayAdjustment();
  const { register, handleSubmit, setValue } = form;

  const onSubmit = (data: any) => {
    setAdjustment(data).then(() => {
      props.onClose()
    })
  };

  return (
    <>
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
          pb: 10,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            position: 'relative'
          }}
        >
          <ButtonBase sx={{
            position: 'absolute',
            top: '.1rem',
            right: '1rem'
          }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
          <Subtitle1 sx={{ pb: 4 }}>Add pay adjustment</Subtitle1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container>
              <Grid mb={4} lg={12} item ml={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Date
                </Body2>
                <StyledDatePicker
                  sx={{
                    '& .MuiInputBase-root input': {
                      padding: '8.5px 14px',
                    },
                  }}

                  // value={selectedDate}
                  onChange={(date) => setValue('date', date?.toISOString().split('T')[0])}
                  format='YYYY/MM/DD'
                />
              </Grid>

              <Grid mb={4} lg={12} item ml={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Amount
                </Body2>
                <InputText size='small' type='number'  {...register("amount")} placeholder='Enter the Amount' />
              </Grid>

              <Grid mb={4} lg={12} item ml={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Type
                </Body2>
                <Select
                  // value={valueAdjustment[getValues('type')]}
                  {...register("type")}
                  // renderValue={(selected) => console.log('ccc', selected)}
                  // renderValue={() => valueAdjustment[getValues('type')]}
                  defaultValue={'adjustment'}
                  // placeholder='adjustment'
                  fullWidth
                >
                  {[
                    { value: 'adjustment', lable: 'Adjustment' },
                    { value: 'deduction', lable: 'Deduction' },
                    { value: 'bonus', lable: 'Bonus' },
                    { value: 'serviceCommission', lable: 'service commission' },
                    { value: 'productCommissionn', lable: 'Product commission' },
                    { value: 'tips', lable: 'Tips' },
                    { value: 'reimbursement', lable: 'Reimbursement' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid lg={12} item ml={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Description
                </Body2>
                <InputText size='small'  {...register("description")} placeholder='Enter the description' />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, gap: 2 }}>
              <Button variant='outlined' sx={{ borderRadius: '10px !important' }} onClick={props.onClose}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                type='submit'
                loading={isLoading}
                disabled={isLoading}
              >
                Submit
              </Button>
            </Box></form>
        </Box>
      </Box>
    </>
  );
};


const StyledDatePicker = styled(DatePicker)({

  '& .MuiButtonBase-root': {
    border: 0,
    boxShadow: 'unset',
  },

});