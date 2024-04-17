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
import { CampaignInfoDrawer } from './CampaignInfoDrawer';

const rows = [
  {
    Campaign: 'Test',
    Status: 'Draft',
    Delivered: '-',
    Opened: '-',
    Clicked: '-',
    type: 'email',
  },
  {
    Campaign: 'Test2',
    Status: 'Draft2',
    Delivered: '-2',
    Opened: '-2',
    Clicked: '-2',
    type: 'text',
  },
];

interface ITableOverviewProps {
  onClickDetail: (type) => void;
}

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
            <TableCell>Campaign</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Delivered</TableCell>
            <TableCell>Opened</TableCell>
            <TableCell>Clicked</TableCell>
            <TableCell>type</TableCell>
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
              key={row.Campaign}
              onClick={() => props.onClickDetail(row.type)}
            >
              <TableCell scope='row'>{row.Campaign}</TableCell>
              <TableCell>{row.Status}</TableCell>
              <TableCell>{row.Delivered}</TableCell>
              <TableCell>{row.Opened}</TableCell>
              <TableCell>{row.Clicked}</TableCell>
              <TableCell>{row.type}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

    </TableContainer>
  );
};
