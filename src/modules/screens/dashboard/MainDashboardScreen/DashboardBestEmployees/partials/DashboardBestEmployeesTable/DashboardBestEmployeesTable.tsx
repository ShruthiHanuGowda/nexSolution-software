import { useState } from 'react';
import Visibility from '@mui/icons-material/Visibility';

import {
  ButtonBase,
  Caption,
  Paper,
  Rating,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { EmptyStarSvg, FillStarSvg } from '@flyksoft/icons/index';

import { BestEmployeeMoreDetailsDrawer } from './partials';

const rows = [
  {
    id: '0',
    serviceUser: 'Saniya-V',
    hiredDate: '11 Nov 2023 ',
    hoursOfWork: '17 h 25 min',
    servicesDone: '10',
    Rate: 5,
    Details: 'test4',
  },
  {
    id: '1',
    serviceUser: 'Tini-Mose',
    hiredDate: '11 Nov 2023 ',
    hoursOfWork: '10 h 5 min',
    servicesDone: '8',
    Rate: 2.5,
    Details: 'test4',
  },
  {
    id: '2',
    serviceUser: 'Saniya-V',
    hiredDate: '11 Nov 2023 ',
    hoursOfWork: '17 h 25 min',
    servicesDone: '6',
    Rate: 3,
    Details: 'test4',
  },
  {
    id: '3',
    serviceUser: 'Tini-Mose',
    hiredDate: '11 Nov 2023 ',
    hoursOfWork: '10 h 5 min',
    servicesDone: '5',
    Rate: 4.5,
    Details: 'test4',
  },
];

export const DashboardBestEmployeesTable = () => {
  const [openEmployeeMoreDetailsDrawer, setOpenEmployeeMoreDetailsDrawer] =
    useState<boolean>(false);
  return (
    <TableContainer sx={{ borderRadius: '0' }} component={Paper}>
      <Table
        sx={{
          minWidth: 650,
          '& th': {
            padding: '8px 16px',
            lineHeight: 1,
          },
          '& td': {
            padding: '12px 16px',
            lineHeight: 1.3,
          },
        }}
        aria-label='simple table'
      >
        <TableHead
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
            '& th': {
              fontSize: '16px',
              fontWeight: '400',
              color: (theme) => theme.palette.text.primary,
              border: 'none',
            },
          }}
        >
          <TableRow>
            <TableCell>Service User</TableCell>
            <TableCell>Hired Date</TableCell>
            <TableCell>Hours of Work</TableCell>
            <TableCell>Services Done</TableCell>
            <TableCell>Rate</TableCell>
            <TableCell>Details</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
          }}
        >
          {rows.map((row) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell scope='row'>{row.serviceUser}</TableCell>
              <TableCell>{row.hiredDate}</TableCell>
              <TableCell>{row.hoursOfWork}</TableCell>
              <TableCell>{row.servicesDone}</TableCell>
              <TableCell>
                <Rating
                  name='simple-controlled'
                  value={row.Rate}
                  icon={<FillStarSvg fontSize='inherit' />}
                  emptyIcon={<EmptyStarSvg fontSize='inherit' />}
                  precision={0.5}
                  readOnly
                />
              </TableCell>
              <TableCell>
                <ButtonBase
                  onClick={() => setOpenEmployeeMoreDetailsDrawer(true)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <Visibility color='primary' />
                  <Caption
                    sx={{
                      color: (theme) => theme.palette.primary.main,
                    }}
                  >
                    View
                  </Caption>
                </ButtonBase>
                <BestEmployeeMoreDetailsDrawer
                  open={openEmployeeMoreDetailsDrawer}
                  onClose={() => setOpenEmployeeMoreDetailsDrawer(false)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
