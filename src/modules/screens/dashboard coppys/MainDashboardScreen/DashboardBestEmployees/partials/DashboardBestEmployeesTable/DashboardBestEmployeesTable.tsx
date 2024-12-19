import { FC, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Visibility from '@mui/icons-material/Visibility';
import { DashBoardTopEmployeesResult } from 'apis/Dashboard/DashboardApi';
import dayjs from 'dayjs';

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

export const DashboardBestEmployeesTable: FC<{
  data: DashBoardTopEmployeesResult;
}> = ({ data }) => {
  const [openEmployeeMoreDetailsDrawer, setOpenEmployeeMoreDetailsDrawer] =
    useState<{
      showDetails: boolean;
      data?: DashBoardTopEmployeesResult['results'][0];
    }>({ showDetails: false });
  const { t } = useTranslation();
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
            <TableCell>{t('Service User')}</TableCell>
            <TableCell sx={{ textAlign: 'center' }}>
              {t('Hired Date')}
            </TableCell>
            <TableCell sx={{ textAlign: 'center' }}>
              {t('Hours of Work')}
            </TableCell>
            <TableCell sx={{ textAlign: 'center' }}>
              {t('Services Done')}
            </TableCell>
            <TableCell sx={{ textAlign: 'center' }}>{t('Rate')}</TableCell>
            <TableCell>{t('Details')}</TableCell>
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
          {data.results.map((row) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell scope='row'>{row.name}</TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                {dayjs(row.createdAt).format('DD-MM-YYYY')}
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                {row.hoursOfWork}
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                {row.servicesDone}
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Rating
                  name='simple-controlled'
                  value={5}
                  icon={<FillStarSvg fontSize='inherit' />}
                  emptyIcon={<EmptyStarSvg fontSize='inherit' />}
                  precision={0.5}
                  readOnly
                />
              </TableCell>
              <TableCell>
                <ButtonBase
                  onClick={() =>
                    setOpenEmployeeMoreDetailsDrawer({
                      data: row,
                      showDetails: true,
                    })
                  }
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
                    {t('View')}
                  </Caption>
                </ButtonBase>
                <BestEmployeeMoreDetailsDrawer
                  open={openEmployeeMoreDetailsDrawer.showDetails}
                  onClose={() =>
                    setOpenEmployeeMoreDetailsDrawer({ showDetails: false })
                  }
                  data={openEmployeeMoreDetailsDrawer.data}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
