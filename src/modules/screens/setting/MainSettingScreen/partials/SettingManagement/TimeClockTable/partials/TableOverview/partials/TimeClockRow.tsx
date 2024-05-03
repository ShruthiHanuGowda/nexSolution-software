import { FunctionComponent } from 'react';
import { TableCell, TableRow } from '@mui/material';
import moment from 'moment';
import { TTimeClock } from 'types/TTimeClock';

interface Props {
  item: TTimeClock;
  onClick: () => void;
}

const TimeClockRow: FunctionComponent<Props> = ({ item, onClick }) => {
  return (
    <TableRow onClick={onClick} sx={{ cursor: 'pointer' }}>
      <TableCell scope='row'>
        {moment(item.date).format('yyyy-MM-dd')}
      </TableCell>
      <TableCell>{item.employee.name}&nbsp;</TableCell>
      <TableCell>{item.branch.name}&nbsp;</TableCell>
      <TableCell>{item.clockIn}&nbsp;</TableCell>
      <TableCell>{item.clockOut}&nbsp;</TableCell>
      <TableCell>{item.paidHours}&nbsp;</TableCell>
    </TableRow>
  );
};

export default TimeClockRow;
