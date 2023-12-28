import { Box, List } from '@flyksoft/design';

import { AppoinmentTabMobileList } from './partials';

export const AppoinmentTabMobile = () => {
  return (
    <Box
      sx={{
        pt: 1,
        '& ul:nth-of-type(odd)': {
          backgroundColor: (theme) => theme.palette.common.white,
        },
      }}
    >
      <List
        sx={{
          pt: 0,
          gap: 1,
          borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`,
        }}
      >
        <AppoinmentTabMobileList
          number='1'
          title='Checkout Date'
          desc='16-11-2023'
        />
        <AppoinmentTabMobileList title='Status' desc='16-11-2023' />
        <AppoinmentTabMobileList title='Employee' desc='Jenny Cooper' />
        <AppoinmentTabMobileList title='Service' desc='Manicure' />
        <AppoinmentTabMobileList title='Invoice no' desc='10-25' />
        <AppoinmentTabMobileList title='Price' desc='250.00 AED' />
        <AppoinmentTabMobileList title='Total Amount' desc='250.00 AED' />
      </List>
      <List
        sx={{
          pt: 0,
          gap: 1,
          borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`,
        }}
      >
        <AppoinmentTabMobileList
          number='2'
          title='Checkout Date'
          desc='16-11-2023'
        />
        <AppoinmentTabMobileList title='Status' desc='16-11-2023' />
        <AppoinmentTabMobileList title='Employee' desc='Jenny Cooper' />
        <AppoinmentTabMobileList title='Service' desc='Manicure' />
        <AppoinmentTabMobileList title='Invoice no' desc='10-25' />
        <AppoinmentTabMobileList title='Price' desc='250.00 AED' />
        <AppoinmentTabMobileList title='Total Amount' desc='250.00 AED' />
      </List>
      <List
        sx={{
          pt: 0,
          gap: 1,
          borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`,
        }}
      >
        <AppoinmentTabMobileList
          number='3'
          title='Checkout Date'
          desc='16-11-2023'
        />
        <AppoinmentTabMobileList title='Status' desc='16-11-2023' />
        <AppoinmentTabMobileList title='Employee' desc='Jenny Cooper' />
        <AppoinmentTabMobileList title='Service' desc='Manicure' />
        <AppoinmentTabMobileList title='Invoice no' desc='10-25' />
        <AppoinmentTabMobileList title='Price' desc='250.00 AED' />
        <AppoinmentTabMobileList title='Total Amount' desc='250.00 AED' />
      </List>
    </Box>
  );
};
