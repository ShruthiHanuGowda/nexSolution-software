
import moment from 'moment';
import React, { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { AddBottomButton, DropMenue } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';
interface IManualPackageTableProps {
  page: number;
  lastPage: number;
  handlePageChange: (value: number) => void;
  headers: string[],
  DropMenueItems: {
    lable: string;
    onClick: (id: string) => void;
    icon: ReactNode;
  }[],
  rows: {
    id: string,
    createdAt: string,
    name: string,
    customer: string,
    status: string,
    price: number,
    currencyType: string,
  }[]
}

export const ManualPackageTable: React.FC<IManualPackageTableProps> = (
  props
) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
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
            {props.headers.map((item) => (
              <TableCell>{t(item)}</TableCell>
            ))}
            <TableCell>&nbsp;</TableCell>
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
          {props?.rows?.map((row, index) => (
            <TableRow
              onClick={() =>
                navigate(
                  `${ROUTES.SETTING_MANUAL_PACKAGE_DETAILS_BASE.main.href}/${row.id}`
                )
              }
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={index}
            >
              <TableCell>
                {' '}
                {moment(row.createdAt).format('YYYY-MM-DD')}{' '}
              </TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.customer}&nbsp;</TableCell>
              <TableCell>{row.status}&nbsp;</TableCell>
              <TableCell>{`${row.currencyType} ${row.price}`}</TableCell>
              <TableCell align='right'>
                <DropMenue items={props.DropMenueItems} info={row?.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: (theme: any) => theme.palette.grey[100],
          '& button': {
            fontWeight: 600,
          },
        }}
        pt={2}
      >
        <Pagination
          sx={{
            '& .MuiPaginationItem-previousNext ': {
              backgroundColor: '#FCFCFC !important',
            },
          }}
          size={'medium'}
          count={props.lastPage}
          page={props.page}
          defaultPage={1}
          onChange={(_, value) => props.handlePageChange(value)}
          shape='rounded'
        />
        <Box></Box>
        <Box mr={2}>
          <AddBottomButton
            onclick={() =>
              navigate(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.href)
            }
          />
        </Box>
      </Box>
    </TableContainer>
  );
};
