import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';

// const rows = [
//   {
//     Date: 'Sat, feb 3, 2024',
//     Employee: 'Saniya-V',
//     Location: 'Beautiful Minds Salon',
//     Clock_In: '8:30 AM',
//     Clock_Out: '11:00 PM',
//     PaidHours: '14 hr 30 min',
//   },
//   {
//     Date: 'Sat, feb 3, 2024',
//     Employee: 'Maria-Ela',
//     Location: 'Beautiful Minds Salon Business Bay',
//     Clock_In: '8:30 AM',
//     Clock_Out: '11:00 PM',
//     PaidHours: '14 hr 30 min',
//   },
//   {
//     Date: 'Sat, feb 3, 2024',
//     Employee: 'Saniya-V',
//     Location: 'Beautiful Minds Salon',
//     Clock_In: '8:30 AM',
//     Clock_Out: '11:00 PM',
//     PaidHours: '14 hr 30 min',
//   },
// ];
export const TableOverview = () => {
  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              backgroundColor: (theme) => theme.palette.grey[100],
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            <TableCell>Number</TableCell>
            <TableCell>Balance</TableCell>
            <TableCell>Purchasing Customer</TableCell>
            <TableCell>Owner Customer</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              '& td': {
                fontSize: '13px',
              },
            },
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {/* {rows.map((row) => (
            <TableRow
              onClick={() =>
                console.log();
              }
          sx={{ cursor: 'pointer' }}
          key={row.id}
            >
          <TableCell scope='row'>{row.Date}</TableCell>
          <TableCell>{row.Employee}&nbsp;</TableCell>
          <TableCell>{row.Location}&nbsp;</TableCell>
          <TableCell>{row.Clock_In}&nbsp;</TableCell>
          <TableCell>{row.Clock_Out}&nbsp;</TableCell>
          <TableCell>{row.PaidHours}&nbsp;</TableCell>
        </TableRow>
          ))} */}
        </TableBody>
      </Table>
    </TableContainer >
  );
};
