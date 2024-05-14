import { Grid } from '@flyksoft/design';

import { Cards } from '../Cards/Cards';

const CARDS_SERVICES = [
  {
    title: 'Service Sales',
    price: 'AED 230.00',
  },
  {
    title: 'Product Sales',
    price: 'AED 45.00',
  },
  {
    title: 'Membership Sales',
    price: 'AED 10.00',
  },
  {
    title: 'Gift Card Sales',
    price: 'AED 50.00',
  },
  {
    title: 'Certificate Redemption',
    price: 'AED 15.00',
  },
  {
    title: 'Membership Discounts',
    price: 'AED 5.00',
  },
  {
    title: 'Package Discounts',
    price: 'AED 45.00',
  },
];

export const AllServiceCards = () => {
  return (
    <Grid
      my={3}
      gap={1}
      justifyContent={'space-around'}
      sx={{ width: '100%' }}
      container
    >
      {CARDS_SERVICES.map((card) => {
        return <Cards title={card.title} price={card.price} />;
      })}
    </Grid>
  );
};
