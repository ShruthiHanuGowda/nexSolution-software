import React from 'react'
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { ButtonBase } from '@mui/material';
import { DeleteSvg } from '@flyksoft/icons/svg';

type RowsObj = {
  Date: string,
  Type: string,
  Amount: string,
};

interface ITableSimpleProps {
  headers: string[];
  rows: RowsObj[];
}

export const TableSimple: React.FC<ITableSimpleProps> = (props) => {

  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              p: 1,
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            {props.headers.map((item) => (
              <TableCell>{item}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            '& tr': {
              '& td': {
                fontSize: '13px',
                p: 1,
                color: '#808080',
              },
            },
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },

          }}
        >
          {props.rows.map((row, index) => (
            <TableRow
              onClick={() => console.log("hi cousin")}
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={index}
            >
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell>{row.Type}</TableCell>
              <TableCell>
                {row.Amount}
                <ButtonBase sx={{ ml: 1 }}>
                  <DeleteSvg fill='black' />
                </ButtonBase>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
