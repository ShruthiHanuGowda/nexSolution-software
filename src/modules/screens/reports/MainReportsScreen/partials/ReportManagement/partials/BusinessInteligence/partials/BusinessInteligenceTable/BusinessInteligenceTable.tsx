import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';

import { TypeMenu } from '../TypeMenue/TypeMenue';
export const BusinessInteligenceTable = () => {
  const boxRef = useRef();
  const { t } = useTranslation();

  const [rows, setRows] = useState([
    {
      Employee: 'Saniya-V',
      colOne: '259.25',
      colTwo: '25.25',
      colThree: '9.74',
      colFour: '21',
      colFive: '2',
      colSix: '9.52',
      colSeven: '1',
      colEight: '4.76',
      colNine: '3',
      colTen: '14.29',
    },
  ]);
  const [showTypeMenue, setShowTypeMenue] = useState(false);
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
          <TableRow
            sx={{
              '& tr': {
                '& td': {
                  border: '1px solid #C0C0C0',
                },
              },
              '& th': {
                textAlign: 'center',
                border: '1px solid #C0C0C0',
              },
            }}
          >
            <TableCell colSpan={2}></TableCell>
            <TableCell colSpan={3}>{t('Hours')}</TableCell>
            <TableCell onClick={() => setShowTypeMenue(true)} colSpan={7}>
              {t('Appointments (All Clients)')}{' '}
            </TableCell>
            <Box ref={boxRef}>
              {showTypeMenue && (
                <TypeMenu
                  handleClose={() => setShowTypeMenue(false)}
                  boxRef={boxRef}
                  menueId='my type menue type1'
                />
              )}
            </Box>
          </TableRow>
          <TableRow
            sx={{
              '& tr': {
                '& td': {
                  border: '1px solid #C0C0C0',
                },
              },
              '& th': {
                textAlign: 'center',

                border: '1px solid #C0C0C0',
              },
            }}
          >
            <TableCell colSpan={2}></TableCell>
            <TableCell colSpan={1}>{t('Avail')}.</TableCell>
            <TableCell colSpan={2}>{t('Booked')}</TableCell>
            <TableCell colSpan={1}>{t('Total')}</TableCell>
            <TableCell colSpan={2}>{t('Requested')}</TableCell>
            <TableCell colSpan={2}>{t('Walk-ins')}</TableCell>
            <TableCell colSpan={2}>{t('Prebookings')}</TableCell>
          </TableRow>
          <TableRow
            sx={{
              '& tr': {
                '& td': {
                  border: '1px solid #C0C0C0',
                },
              },
              '& th': {
                border: '1px solid #C0C0C0',
              },
            }}
          >
            <TableCell colSpan={2}>{t('Employee')}</TableCell>
            <TableCell colSpan={1}>#</TableCell>
            <TableCell colSpan={1}>#</TableCell>
            <TableCell colSpan={1}>%</TableCell>
            <TableCell colSpan={1}>#</TableCell>
            <TableCell colSpan={1}>#</TableCell>
            <TableCell colSpan={1}>%</TableCell>
            <TableCell colSpan={1}>#</TableCell>
            <TableCell colSpan={1}>%</TableCell>
            <TableCell colSpan={1}>#</TableCell>
            <TableCell colSpan={1}>%</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              borderRadius: '0',
              '& td': {
                fontSize: '13px',
                borderRadius: '0',
                border: '1px solid #C0C0C0 !important',
              },
            },
            '& th': {
              fontSize: '16px',
              borderRadius: '0',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              borderRadius: '0',
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {rows.map((row) => (
            <>
              <TableRow
                sx={{
                  '& tr': {
                    '& td': {
                      borderRadius: '0',
                      border: '1px solid grey !important',
                    },
                  },
                  '& th': {
                    border: '1px solid grey',
                  },
                }}
                key={row.Employee}
              >
                <TableCell colSpan={2} scope='row'>
                  {row.Employee}
                </TableCell>
                <TableCell scope='row'>{row.colOne}</TableCell>
                <TableCell scope='row'>{row.colTwo}</TableCell>
                <TableCell scope='row'>{row.colThree}</TableCell>
                <TableCell scope='row'>{row.colFour}</TableCell>
                <TableCell scope='row'>{row.colFive}</TableCell>
                <TableCell scope='row'>{row.colSix}</TableCell>
                <TableCell scope='row'>{row.colSeven}</TableCell>
                <TableCell scope='row'>{row.colEight}</TableCell>
                <TableCell scope='row'>{row.colNine}</TableCell>
                <TableCell scope='row'>{row.colTen}</TableCell>
              </TableRow>
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
