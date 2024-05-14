import { useState } from 'react';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { ShowContainedSvg } from '@flyksoft/icons/svg/common/ShowContained';

import { PrductDetailsTableReport } from '../ProductDetailsTableReport/ProductDetailsTableReport';
import { ServiceDetailsTableReport } from '../ServiceDetailsTableReport/ServiceDetailsTableReport';

export const EmployeeSalesReportTable = () => {
  const [rows, setRows] = useState([
    {
      id: 1,
      Date: 'Apr 6, 2024',
      Employee: 'Saniya-V',
      Services: '2',
      Service_sales: '300.00',
      Products: '3',
      Product_Sales: '150.00',
      Total: '450.00',
      show: false,
    },
    {
      id: 2,
      Date: 'Apr 6, 2024',
      Employee: 'Maria-Ela',
      Services: '7',
      Service_sales: '800.00',
      Products: '2',
      Product_Sales: '45.00',
      Total: '845.00',
      show: false,
    },
  ]);
  const handleShowDetails = (id: number) => {
    setRows((prevState) => {
      return prevState.map((row) => {
        if (row.id === id) {
          return {
            ...row,
            show: !row.show,
          };
        } else {
          return row;
        }
      });
    });
  };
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
            <TableCell>Date</TableCell>
            <TableCell>Employee</TableCell>
            <TableCell>Services</TableCell>
            <TableCell>Service sales</TableCell>
            <TableCell>Products</TableCell>
            <TableCell>Product Sales</TableCell>
            <TableCell>Total</TableCell>
            <TableCell></TableCell>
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
          {rows.map((row) => (
            <>
              <TableRow
                onClick={() => handleShowDetails(row.id)}
                sx={{ cursor: 'pointer' }}
                key={row.Date}
              >
                <TableCell scope='row'>{row.Date}</TableCell>
                <TableCell scope='row'>{row.Employee}</TableCell>
                <TableCell scope='row'>{row.Services}</TableCell>
                <TableCell scope='row'>{row.Service_sales}</TableCell>
                <TableCell scope='row'>{row.Products}</TableCell>
                <TableCell>{row.Product_Sales}</TableCell>
                <TableCell>{row.Total}</TableCell>
                <TableCell scope='row'>
                  {' '}
                  <ShowContainedSvg style={{ width: '20px', height: '20px' }} />
                </TableCell>
              </TableRow>
              {row.show && (
                <>
                  <TableRow
                    sx={{
                      cursor: 'pointer',
                      borderRadius: '0px',
                      backgroundColor: (theme) =>
                        `${theme.palette.grey[100]} !important`,
                    }}
                    key={'row.Employee'}
                  >
                    <TableCell colSpan={8}>
                      <ServiceDetailsTableReport />
                    </TableCell>
                  </TableRow>
                  <TableRow
                    sx={{
                      cursor: 'pointer',
                      borderRadius: '0px',
                      backgroundColor: (theme) =>
                        `${theme.palette.grey[100]} !important`,
                      borderTop: '0',
                    }}
                    key={'row.Employee'}
                  >
                    <TableCell sx={{ borderTop: '0' }} colSpan={8}>
                      <PrductDetailsTableReport />
                    </TableCell>
                  </TableRow>
                </>
              )}
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
