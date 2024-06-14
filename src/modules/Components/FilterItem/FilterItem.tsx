import React from 'react';

import { Body2 } from '@flyksoft/design/components';
import { Box, ButtonBase, Grid } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';

interface IFilterItemProps {
  property: string;
  value: string;
  onDelete: () => void;
}

export const FilterItem: React.FC<IFilterItemProps> = (props) => {
  return (
    <Grid
      item
      sx={{
        borderRadius: (theme: any) => theme.spacing(1.5),
        boxShadow: (theme: any) => theme.shadows[11],
        backgroundColor: '#F7F7F9',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: '.8rem 0',
      }}
      mb={2}
    >
      <Box sx={{ display: 'flex', flexDirection: 'row', marginLeft: '1rem' }}>
        <Body2
          fontSize={15}
          fontWeight={600}
          sx={{
            color: '#808080',
          }}
        >
          {props.property}
        </Body2>
        :<Body2 ml={2}>{props.value}</Body2>
      </Box>
      <ButtonBase onClick={() => props.onDelete()} sx={{ marginRight: '2rem' }}>
        <CloseSvg />
      </ButtonBase>
    </Grid>
  );
};
