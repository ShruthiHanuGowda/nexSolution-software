import { useState } from 'react';
import { Grid, ButtonBase, Subtitle1 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Select, MenuItem, Box, Body2 } from '@flyksoft/design/components';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import {
  Button,
} from '@flyksoft/design';

export const AddPayAdjustmentModal = (props: {
  onClose: () => void;
}) => {
  const [type, setType] = useState('');
  const [amount, setAmount] = useState('');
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
          <Grid container>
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
                onChange={(value) => {
                  setType(value);
                }}
                defaultValue='Saniya, Tina, and 2 others '
                fullWidth
              >
                {[
                  { value: 'Pay adjustment', lable: 'Pay adjustment' },
                  { value: 'Bonus', lable: 'Bonus' },
                  { value: 'Service commission', lable: 'Service commission' },
                  { value: 'Product commission', lable: 'Product commission' },
                  { value: 'Tips', lable: 'Tips' },
                  { value: 'Reimbursement', lable: 'Reimbursement' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid mb={4} lg={12} item ml={2}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Amount
              </Body2>
              <Select
                onChange={(value) => {
                  setAmount(value);
                }}
                defaultValue='e.g. AED 40.00'
                fullWidth
              >
                {[
                  { value: 'amount one', lable: 'amount one' },
                  { value: 'amount two', lable: 'amount two' },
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
                mb={2}
              >
                Description
              </Body2>
              <InputText size='small' placeholder='Enter the description' />
            </Grid>
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
            <Button variant='outlined' onClick={props.onClose}>Cancel</Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
