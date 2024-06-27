import { Grid } from '@flyksoft/design';

import { salesReportApiResponse } from 'apis/Report/ReportApi';
import { FC } from 'react';
import { Cards } from '../Cards/Cards';


interface AllServiceCardsProps {
  data: salesReportApiResponse
}
export const AllServiceCards: FC<AllServiceCardsProps> = ({ data }) => {
  const CARDS_SERVICES = [
    {
      title: 'Service Sales',
      price: data.serviceSales,
    },
    {
      title: 'Product Sales',
      price: data.productSales,
    },
    {
      title: 'Membership Sales',
      price: data.membershipSales,
    },
    {
      title: 'Gift Card Sales',
      price: data.giftCardSales,
    },
    {
      title: 'Certificate Redemption',
      price: data.giftRedemption,
    },
    {
      title: 'Membership Discounts',
      price: data.membershipDiscount,
    },
    {
      title: 'Package Discounts',
      price: data.packageDiscount,
    },
    {
      title: 'Package Sales',
      price: data.packageSales,
    },
    {
      title: 'Discount',
      price: data.totalDiscount,
    },
    {
      title: 'Daily Deals',
      price: data.dailydealDiscount,
    },
    {
      title: ' Points Discounts',
      price: data.pointsDiscount,
    },

  ];
  return (
    <Grid
      my={3}
      gap={1}
      justifyContent={'space-between'}
      sx={{ width: '100%' }}
      container
    >
      {CARDS_SERVICES.map((card) => {
        return <Cards title={card.title} price={String(data.currencyType + ' ' + card.price)} />;
      })}
    </Grid>
  );
};
