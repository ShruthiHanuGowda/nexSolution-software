import { FunctionComponent } from 'react';
import { Skeleton, TableCell, TableRow } from '@mui/material';

const TimeClockSkeletonRow: FunctionComponent = () => {
  return (
    <TableRow>
      <TableCell scope='row'>
        <Skeleton variant='text' width={70} />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' width={80} />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' width={90} />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' width={60} />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' width={70} />
      </TableCell>
      <TableCell>
        <Skeleton variant='text' width={70} />
      </TableCell>
    </TableRow>
  );
};

export default TimeClockSkeletonRow;
