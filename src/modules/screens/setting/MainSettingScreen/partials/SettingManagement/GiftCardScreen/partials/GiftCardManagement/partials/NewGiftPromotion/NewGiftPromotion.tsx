import { useState } from 'react';
import { Body2 } from '@flyksoft/design/components';
import {
  Grid,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Select, MenuItem, Box, Button } from '@flyksoft/design/components';

export const NewGiftPromotion = () => {
  const theme = useTheme();
  const [startDate, setStartDate] = useState('');
  return (
    <>
      <Grid
        container
        px={3}
        pb={0}
        direction={"column"}
      >
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600} >
            Promotions
          </Body2>
        </Grid>
        <Grid item>
          <Body2 mt={2} sx={{
            color: '#808080'
          }}>
            A promotion allows customers to purchase a gift card for a set amount.
          </Body2>
        </Grid>
        <Grid item mt={4}>
          <Grid
            container
            p={2}
            lg={8}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '600px', // Default width for larger screens
              [theme.breakpoints.down('sm')]: {
                width: 'auto', // Set width to auto for screens under 800px
              },
              height: 'fit-content',
            }}
            direction='column'
          >
            <Grid item mb={3}>
              <Body2 fontWeight={600} fontSize={20} mt={2}>
                New Gift Card Promotion
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Display Name
              </Body2>
              <InputText size='small' placeholder='e.g. Valentins day special' />
              <Body2 fontSize={12}>
                Customers will see this as the name of the promotion when they buy gift cards online.
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Description
              </Body2>
              <InputText size='small' multiline rows={3} placeholder='What is this promotion all about?' />
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Gift Card Value
              </Body2>
              <InputText size='small' placeholder='e.g. AED 100.00' />
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Sale Price
              </Body2>
              <InputText size='small' placeholder='e.g. AED 50.00' />
              <Body2 fontSize={12}>
                This is the price that people have to pay to buy this gift card.
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Start Date
              </Body2>
              <Select
                onChange={(value) => {
                  setStartDate(value);
                }}
                defaultValue='February 6, 2024'
                fullWidth
              >
                {[
                  { value: 'After 1 month', lable: 'After 1 month' },
                  { value: 'After 2 month', lable: 'After 2 month' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
              <Body2 fontSize={12}>
                This promotion will be active starting February 6, 2024 at 12:01am IRST.
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                End Date
              </Body2>
              <Select
                onChange={(value) => {
                  setStartDate(value);
                }}
                defaultValue='No end date'
                fullWidth
              >
                {[
                  { value: 'After 1 month', lable: 'After 1 month' },
                  { value: 'After 2 month', lable: 'After 2 month' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
              <Body2 fontSize={12}>
                This promotion will stay active until deleted.
              </Body2>
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined'>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
              >
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
