import { FC, useState } from 'react';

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
import { employeeSalesReportApiResponse } from 'apis/Report/ReportApi';

interface EmployeeSalesReportTableProps {
  data: employeeSalesReportApiResponse | undefined;
}

export const EmployeeSalesReportTable: FC<EmployeeSalesReportTableProps> = ({ data }) => {
  console.log("employee data", data?.employees)

  const [rows, setRows] = useState([
    {
      id: "",
      Date: '',
      Employee: '',
      Services: '',
      Service_sales: '',
      Products: null,
      Product_Sales: '',
      Total: '',
      show: false,
    }
  ]);
  const handleShowDetails = (id: string) => {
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
          {data?.employees?.map((row) => (
            <>
              <TableRow
                onClick={() => handleShowDetails(row.id)}
                sx={{ cursor: 'pointer' }}
                key={row.id}
              >
                <TableCell scope='row'>{"row.Date"}</TableCell>
                <TableCell scope='row'>{row.name}</TableCell>
                <TableCell scope='row'>{row.serviceCount}</TableCell>
                <TableCell scope='row'>{row.serviceSales}</TableCell>
                <TableCell scope='row'>{row.productCount}</TableCell>
                <TableCell>{row.productSales}</TableCell>
                <TableCell>{"row.Total"}</TableCell>
                <TableCell scope='row'>
                  {' '}
                  <ShowContainedSvg style={{ width: '20px', height: '20px' }} />
                </TableCell>
              </TableRow>
              {/* {row.show && (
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
              )} */}
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
