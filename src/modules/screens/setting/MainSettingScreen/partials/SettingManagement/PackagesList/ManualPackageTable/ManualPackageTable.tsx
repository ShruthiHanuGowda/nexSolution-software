import { useNavigate } from 'react-router-dom';
import moment from 'moment';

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
import { ROUTES } from '@flyksoft/routes/router';

export const ManualPackageTable = (props) => {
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
              <TableCell>{item}</TableCell>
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
              <TableCell scope='row'>{row.id}</TableCell>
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
    </TableContainer>
  );
};
