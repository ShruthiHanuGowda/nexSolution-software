import { FunctionComponent } from 'react';
import { Skeleton } from '@mui/material';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

interface Props {
  title: string;
  value?: string | number;
  isLoading?: boolean;
}

const BranchDataRow: FunctionComponent<Props> = ({
  title,
  value,
  isLoading,
}) => {
  return (
    <Grid item mt={2.5}>
      <Body1
        sx={{
          color: '#808080',
        }}
        fontWeight={600}
        fontSize={16}
        mb={0.5}
      >
        {title}
      </Body1>
      <Body2 fontSize={15} fontWeight={500}>
        {value}
      </Body2>
      {isLoading && <Skeleton variant='text' width='120px' />}
    </Grid>
  );
};

export default BranchDataRow;
