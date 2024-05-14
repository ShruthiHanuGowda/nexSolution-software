import React from 'react';

import { Body2, Grid } from '@flyksoft/design';

interface ICards {
  title: string;
  price: string;
}

export const Cards: React.FC<ICards> = ({ title, price }) => {
  return (
    <Grid
      lg={2.5}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      p={2}
    >
      <Body2 mt={1}>{title}</Body2>
      <Body2 mt={3} fontWeight={600} fontSize={16}>
        {price}
      </Body2>
    </Grid>
  );
};
