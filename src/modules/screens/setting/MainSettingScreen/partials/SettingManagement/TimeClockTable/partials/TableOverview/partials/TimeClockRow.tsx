import { TableCell, TableRow } from '@mui/material';
import moment from 'moment';
import { FunctionComponent } from 'react';
import { TTimeClock } from 'types/TTimeClock';

interface Props {
  item: TTimeClock;
  onClick: () => void;
}

const TimeClockRow: FunctionComponent<Props> = ({ item, onClick }) => {
  return (
    <TableRow onClick={onClick} sx={{ cursor: 'pointer' }}>
      <TableCell scope='row'>
        {moment(item.date).format('yyyy MMM DD')}
      </TableCell>
      <TableCell>{item.employee.name}</TableCell>
      <TableCell>{item.branch.name}</TableCell>
      <TableCell>{moment(item.clockIn).format('hh:mm A')}</TableCell>
      <TableCell>
        {item.clockOut ? moment(item.clockOut).format('hh:mm A') : ''}
      </TableCell>
      <TableCell>{item.paidHours}</TableCell>
    </TableRow>
  );
};

export default TimeClockRow;
