import { FunctionComponent } from 'react';
import { Skeleton, TableCell, TableRow } from '@mui/material';

import { DropMenue } from '@flyksoft/modules/Components';

const ExpenseSkeleton: FunctionComponent = () => {
  return (
    <TableRow
      sx={{
        cursor: 'pointer',
        '& td': {
          fontWeight: '600',
        },
      }}
    >
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' />
      </TableCell>
      <TableCell onClick={(event) => event.stopPropagation()}>
        <DropMenue items={[]} />
      </TableCell>
    </TableRow>
  );
};

export default ExpenseSkeleton;
