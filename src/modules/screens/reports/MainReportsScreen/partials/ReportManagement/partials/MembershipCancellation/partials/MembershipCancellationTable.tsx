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
import { useState } from 'react';

const ROWS = [
  {
    Started: 'Apr 12, 2024',
    Customer: 'Martin Peter',
    Phone_Number: '09715481201',
    Email: 'martin123@gmail.com',
    Membership_Name: 'Monthly Nails',
    Canceled_On: 'Dec 12, 2024',
  },
];

export const MembershipCancellationTable = ({ data }) => {
  const { t } = useTranslation();
  const [resultData, setResultData] = useState([
    ...data.results.map((item) => ({ ...item, show: false })),
  ]);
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
            <TableCell>{t('Started')}</TableCell>
            <TableCell align='center'>{t('Customer')}</TableCell>
            <TableCell align='center'>{t('Phone Number')}</TableCell>
            <TableCell align='left'>{t('Email')}</TableCell>
            <TableCell align='center'>{t('Membership Name')}</TableCell>
            <TableCell align='center'>{t('Canceled On')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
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
          {/* {ROWS.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.Started}>
              <TableCell scope='row'>{row.Started}</TableCell>
              <TableCell scope='row'>{row.Customer}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Phone_Number}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Email}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Membership_Name}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Canceled_On}
              </TableCell>
            </TableRow>
          ))} */}
          {resultData && resultData.length > 0 ? (
            resultData.map((row, index) => (
              <>
                <TableRow
                  // onClick={() => handleShowDetails(row.category)}
                  sx={{ cursor: 'pointer' }}
                  key={row.purchaseDate}
                >
                  <TableCell scope='row'>{row.purchaseDate}</TableCell>
                  <TableCell scope='row'>{row.customer}</TableCell>
                  <TableCell scope='row'>{row.phone}</TableCell>
                  <TableCell scope='row'>{row.email}</TableCell>
                  <TableCell scope='row'>{row.memberhsip}</TableCell>
                  <TableCell scope='row'>{row.canceledAt}</TableCell>
                  {/* <TableCell scope='row'>
                    {row.show ? (
                      <HideSvg style={{ width: '20px', height: '20px' }} />
                    ) : (
                      <ShowContainedSvg
                        style={{ width: '20px', height: '20px' }}
                      />
                    )}
                  </TableCell> */}
                </TableRow>
              </>
            ))
          ) : (
            <TableRow
              sx={{ cursor: 'pointer', bgcolor: 'transparent' }}
              key={'No products'}
            >
              <TableCell sx={{ border: 'none' }}>
                No products in stock in the selected period.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
