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
import { DropMenue } from '@flyksoft/modules/Components';
import { EditSvg, DeleteSvg } from '@flyksoft/icons/svg';
const rows = [
  {
    Date: '2/13/2024',
    Name: 'Test',
    CreatedBy: 'Admin',
    DateRange: '2/13/2024 to 3/13/2024',
    Status: 'AED 50.00',
    Revenue: '0',
  },
];
const DropMenueItems = [
  {
    lable: 'Edit',
    icon: <EditSvg />,
    onClick: () => console.log('peaceful like wind'),
  },
  {
    lable: 'Delete',
    icon: <DeleteSvg />,
    onClick: () => console.log('deletion'),
  },
];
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
            <TableCell>Date</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Created by</TableCell>
            <TableCell>Date range</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Revenue</TableCell>
            <TableCell></TableCell>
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
          {rows.map((row) => (
            <TableRow
              sx={{ cursor: 'pointer' }}
              key={row.Date}
            >
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell>{row.Name}</TableCell>
              <TableCell>{row.CreatedBy}</TableCell>
              <TableCell>{row.DateRange}</TableCell>
              <TableCell>{row.Status}</TableCell>
              <TableCell>{row.Revenue}</TableCell>
              <TableCell>
                <DropMenue items={DropMenueItems} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

    </TableContainer>
  );
};
