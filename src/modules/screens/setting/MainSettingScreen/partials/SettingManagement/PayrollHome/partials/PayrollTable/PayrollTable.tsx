import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { AddSquare } from '@flyksoft/icons/svg';
import { showNumber } from 'helpers/methods';
import { AddPayAdjustmentModal } from '../AddPayAdjustmentModal/AddPayAdjustmentModal';

const TABLE_HEADERS = [
  'Name',
  'Hours',
  'Salary',
  'Hourly Comp',
  'Services',
  'Service Sales',
  'Service Comp',
  'Products',
  'Product Sales',
  'Products Comp',
  'Tips',
  'Pay Adjustments',
  'Deduction',
  'Total',
];



const TableSimple = ({ data }: any) => {
  const [addPayAdjustmentOpen, setAddPayAdjustmentOpen] = useState(false);
  const [employeeId, setEmployeeId] = useState<string>('')
  const { t } = useTranslation();

  const handleAdjustment = (id: string) => {
    setEmployeeId(id)
    setAddPayAdjustmentOpen(true)
  }


  return (
    <>
      <TableContainer component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              '& th': {
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
                border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
              },
            }}
          >
            <TableRow>
              {TABLE_HEADERS.map((item) => (
                <TableCell>{t(item)}</TableCell>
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
            {data?.map((row, index) => (
              <TableRow
                onClick={() => { }}
                sx={{
                  '& td': {
                    fontWeight: '600',
                    border: (theme: any) =>
                      `2px solid ${theme.palette.grey[300]}`,
                  },
                }}
                key={index}
              >
                <TableCell scope='row'>{row.name}</TableCell>
                <TableCell>{showNumber(row.hours)}</TableCell>
                <TableCell>{showNumber(row.salary)}</TableCell>
                <TableCell>{showNumber(row.hourlyComp)}</TableCell>
                <TableCell>{showNumber(row.serviceCount)}</TableCell>
                <TableCell>{showNumber(row.serviceSales)}</TableCell>
                <TableCell>{showNumber(row.serviceComp)}</TableCell>
                <TableCell>{showNumber(row.productCount)}</TableCell>
                <TableCell>{showNumber(row.productSales)}</TableCell>
                <TableCell>{showNumber(row.productComp)}</TableCell>
                <TableCell>{showNumber(row.tips)}</TableCell>
                <TableCell
                  sx={{ cursor: 'pointer' }}
                  onClick={() => handleAdjustment(row.id)}
                >
                  <AddSquare style={{ width: 15, height: 15 }} />{' '}
                  {showNumber(row.payAdjustment)}
                </TableCell>
                <TableCell>{showNumber(row.deduction)}</TableCell>
                <TableCell>{showNumber(row.total)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Modal
        open={addPayAdjustmentOpen}
        onClose={() => setAddPayAdjustmentOpen(false)}
      >
        <AddPayAdjustmentModal employee={employeeId} onClose={() => setAddPayAdjustmentOpen(false)} />
      </Modal>
    </>
  );
};

export default memo(TableSimple)
