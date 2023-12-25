import { FunctionComponent } from 'react';

import { Box, ButtonBase, Drawer, List, Subtitle2 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

import { TableFilterDrawerProps } from './TableFilterDrawer.types';

export const TableFilterDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
  const list = () => (
    <Box sx={{ width: { lg: '364px', xs: '100%' } }} role='presentation'>
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          p: 4,
          pb: 0,
        }}
      >
        <ButtonBase onClick={props.onClose}>
          <CloseSvg />
        </ButtonBase>
        <Subtitle2>Filter</Subtitle2>
      </Box>
      <List>test</List>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer anchor='right' open={props.open} onClose={props.onClose}>
          {list()}
        </Drawer>
      </div>
    </>
  );
};
