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
import { CurrentCashDrawer } from '../CurrentCashDrawer/CurrentCashDrawer';
import { CountDetailDrawer } from '../CountDetailsDrawer/CountDetailsDrawer';

export const TableSimple = (props) => {
  const [openCashDrawer, setOpenCashDrawer] = useState<boolean>(false);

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
              <TableCell>{item}</TableCell>
            ))}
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
          {props.rows.map((row, index) => (
            <TableRow
              onClick={() => setOpenCashDrawer(true)}
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={index}
            >
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell>{row.Expected}&nbsp;</TableCell>
              <TableCell>{row.Actual}&nbsp;</TableCell>
              <TableCell>{row.Difference}&nbsp;</TableCell>
              <TableCell>{row.PayIns}&nbsp;</TableCell>
              <TableCell>{row.PayOuts}&nbsp;</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* <CurrentCashDrawer open={openCashDrawer} onClose={() => setOpenCashDrawer(false)} /> */}
      <CountDetailDrawer open={openCashDrawer} onClose={() => setOpenCashDrawer(false)} />
    </TableContainer>
  );
};
