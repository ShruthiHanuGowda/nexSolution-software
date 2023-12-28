import { Box, List } from '@flyksoft/design';

import { ProductTabMobileList } from './partials';

export const ProductTabMobile = () => {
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
        <ProductTabMobileList title='Purchase Date' desc='16-11-2023' />
        <ProductTabMobileList
          title='Branch Name'
          desc='Beautiful Minds Salon'
        />
        <ProductTabMobileList title='Barcode' desc='32876592' />
        <ProductTabMobileList title='Product' desc='Shampoo' />
        <ProductTabMobileList title='Invoice no' desc='10-25' />
        <ProductTabMobileList title='Qty' desc='1' />
        <ProductTabMobileList title='Price' desc='250.00 AED' />
        <ProductTabMobileList title='Total Amount' desc='250.00 AED' />
      </List>

      <List
        sx={{
          pt: 0,
          gap: 1,
          borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`,
        }}
      >
        <ProductTabMobileList title='Purchase Date' desc='16-11-2023' />
        <ProductTabMobileList
          title='Branch Name'
          desc='Beautiful Minds Salon'
        />
        <ProductTabMobileList title='Barcode' desc='32876592' />
        <ProductTabMobileList title='Product' desc='Shampoo' />
        <ProductTabMobileList title='Invoice no' desc='10-25' />
        <ProductTabMobileList title='Qty' desc='1' />
        <ProductTabMobileList title='Price' desc='250.00 AED' />
        <ProductTabMobileList title='Total Amount' desc='250.00 AED' />
      </List>

      <List
        sx={{
          pt: 0,
          gap: 1,
          borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`,
        }}
      >
        <ProductTabMobileList title='Purchase Date' desc='16-11-2023' />
        <ProductTabMobileList
          title='Branch Name'
          desc='Beautiful Minds Salon'
        />
        <ProductTabMobileList title='Barcode' desc='32876592' />
        <ProductTabMobileList title='Product' desc='Shampoo' />
        <ProductTabMobileList title='Invoice no' desc='10-25' />
        <ProductTabMobileList title='Qty' desc='1' />
        <ProductTabMobileList title='Price' desc='250.00 AED' />
        <ProductTabMobileList title='Total Amount' desc='250.00 AED' />
      </List>
    </Box>
  );
};
