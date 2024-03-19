import { useParams } from 'react-router-dom';
import { useGetFilteredHistoryProduct } from 'apis/Customer/customerApi';

import { Box, List } from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

import { ProductTabMobileList } from './partials';

export const ProductTabMobile = () => {
  const { id } = useParams();

  const { data: customerProducts } = useGetFilteredHistoryProduct(
    BRANCH_ID,
    id
  );
  return (
    <Box
      sx={{
        pt: 1,
        '& ul:nth-of-type(odd)': {
          backgroundColor: (theme) => theme.palette.common.white,
        },
      }}
    >
      {customerProducts?.results?.map((row) => (
        <List
          sx={{
            pt: 0,
            gap: 1,
            borderTop: (theme) => `1px solid ${theme.palette.grey[300]}`,
          }}
        >
          <ProductTabMobileList title='Purchase Date' desc={row.purchaseDate} />
          <ProductTabMobileList
            title='Branch Name'
            desc='Beautiful Minds Salon'
          />
          <ProductTabMobileList title='Barcode' desc={row.barcode} />
          <ProductTabMobileList title='Product' desc={row.name} />
          <ProductTabMobileList title='Invoice no' desc={row.invoiceNumber} />
          <ProductTabMobileList title='Qty' desc={row.quantity} />
          <ProductTabMobileList title='Price' desc={row.price} />
          <ProductTabMobileList title='Total Amount' desc={row.total} />
        </List>
      ))}
    </Box>
  );
};
