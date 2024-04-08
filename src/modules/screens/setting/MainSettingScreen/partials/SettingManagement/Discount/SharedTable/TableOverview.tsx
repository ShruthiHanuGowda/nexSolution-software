import React, { ReactNode, useState } from 'react';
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
import { IDropMenueItem, ITableHeader, ITableOverviewProps } from './SharedTable.type';

export const TableOverview: React.FC<ITableOverviewProps> = (props) => {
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
          {props.rows.map((row) => (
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
                <DropMenue items={props.DropMenueItems} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

    </TableContainer>
  );
};
