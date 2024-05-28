import { useNavigate } from 'react-router-dom';
import { TextField } from '@mui/material';

import {
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { DeleteSvg } from '@flyksoft/icons/svg';

const SERVICES = [
  {
    product: 'Shampoo / Conditioner',
  },
  {
    product: 'Shampoo / Conditioner /Treatmen / Ceratin',
  },
];

export const ProductsTable = (props) => {
  const navigate = useNavigate();
  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            <TableCell>Products</TableCell>
            <TableCell>Discounts</TableCell>
            <TableCell>Visits</TableCell>
            <TableCell>&nbsp;</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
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
          {SERVICES.map((row, index) => (
            <TableRow
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={index}
            >
              <TableCell scope='row'>{row.product}</TableCell>
              <TableCell>
                {' '}
                <TextField
                  type='number'
                  sx={{
                    '&.MuiTextField-root': { width: '6rem' },
                    '& input': {
                      padding: '0rem !important',
                      paddingTop: '.5rem !important',
                    },
                  }}
                />{' '}
              </TableCell>
              <TableCell>
                {' '}
                <TextField
                  type='number'
                  sx={{
                    '&.MuiTextField-root': { width: '6rem' },
                    '& input': {
                      padding: '0rem !important',
                      paddingTop: '.5rem !important',
                    },
                  }}
                />{' '}
              </TableCell>
              <TableCell onClick={(event) => event.stopPropagation()}>
                <ButtonBase>
                  <DeleteSvg />
                </ButtonBase>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
