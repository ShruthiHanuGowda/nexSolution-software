import React from 'react';
import { useTranslation } from 'react-i18next';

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

import { ITableOverviewProps } from './SharedTable.type';

export const TableOverview: React.FC<ITableOverviewProps> = (props) => {
  const { t } = useTranslation();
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
            <TableCell>{t('Date')}</TableCell>
            <TableCell>{t('Name')}</TableCell>
            <TableCell>{t('Created by')}</TableCell>
            <TableCell>{t('Date range')}</TableCell>
            <TableCell>{t('Visits')}</TableCell>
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
          {props?.rows?.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row?.id}>
              <TableCell scope='row'>{row?.date}</TableCell>
              <TableCell>{row?.name}</TableCell>
              <TableCell>{row?.createdBy}</TableCell>
              <TableCell>{row?.dateRange?.startDate}</TableCell>
              <TableCell>{row?.visits}</TableCell>
              <TableCell align='right'>
                <DropMenue items={props.DropMenueItems} info={row?.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
