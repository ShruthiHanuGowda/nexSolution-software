import { Skeleton } from '@mui/material';
import { FunctionComponent } from 'react';

import { Body2 } from '@flyksoft/design/components';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

interface Props {
  title: string;
  value?: string;
  isLoading?: boolean;
  isTag?: boolean;
}

const DetailsRow: FunctionComponent<Props> = ({ title, value, isLoading, isTag }) => {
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
      {isLoading ? (
        <Skeleton variant='text' width={180} />
      ) : isTag ? (
        <a href={value} target="_blank" rel="noopener noreferrer" style={{
          fontSize: '15px',
          fontWeight: 500,
          wordBreak: 'break-word',
          overflowWrap: 'break-word',
          display: 'inline-block',
          maxWidth: '100%'
        }}>
          {value || '--'}
        </a>
      ) : (
        <Body2 fontSize={15} fontWeight={500}>
          {value || '--'}
        </Body2>
      )}
    </Grid>
  );
};

export default DetailsRow;
