import { FunctionComponent } from 'react';

import { Caption, ListItem, Subtitle3 } from '@flyksoft/design';

import { ProductTabMobileListProps } from './ProductTabMobileList.type';

export const ProductTabMobileList: FunctionComponent<
  ProductTabMobileListProps
> = (props) => {
  return (
    <>
      <ListItem
        sx={{
          display: 'flex',
          gap: 2,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Caption sx={{ fontWeight: 600 }}>{props.title}</Caption>
        <Subtitle3 sx={{ fontWeight: 500 }}>{props.desc}</Subtitle3>
      </ListItem>
    </>
  );
};
