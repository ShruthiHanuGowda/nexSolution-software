import { useTranslation } from 'react-i18next';
import moment from 'moment';

import {
  Body2,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
interface ITableOverviewProps {
  onClickDetail: (id: string) => void;
}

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
            <TableCell>{t('Campaign')}</TableCell>
            <TableCell>{t('Status')}</TableCell>
            <TableCell align='center'>{t('Delivered')}</TableCell>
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
            <TableRow
              sx={{ cursor: 'pointer' }}
              key={row.id}
              onClick={() => props.onClickDetail(row.id, row.status)}
            >
              <TableCell scope='row'>
                {row.name}
                <Body2
                  mt={0.5}
                  fontWeight={400}
                  fontSize={10}
                  sx={{ color: '#101010' }}
                >
                  Created on{' '}
                  {moment(row.createdAt).format('MMM DD YYYY - HH:MM A')}
                </Body2>
              </TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell align='center'>{row.delivered}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
