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

import { employeeSalesReportApiResponse } from 'apis/Report/ReportApi';

interface EmployeeSalesReportTableProps {
  data: employeeSalesReportApiResponse | undefined;
}

export const EmployeeSalesReportTable: FC<EmployeeSalesReportTableProps> = ({ data }) => {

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
            <TableCell>Order Date</TableCell>
            <TableCell>Order No</TableCell>
            <TableCell>Customer Name</TableCell>
            <TableCell>Shipping Address</TableCell>
            <TableCell>Shipping Method</TableCell>
            <TableCell>Subtotal</TableCell>
            <TableCell>Tax</TableCell>
            <TableCell>Shipping & Handling</TableCell>
            <TableCell>Shipping</TableCell>
            <TableCell>Total</TableCell>
            <TableCell>Refund</TableCell>
            <TableCell>Order Status</TableCell>
            <TableCell>Order Detail</TableCell>
            <TableCell>Shipping Date</TableCell>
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
          {/* {data?.employees?.map((row) => ( */}
          <>
            <TableRow
              onClick={() => handleShowDetails("id")}
              sx={{ cursor: 'pointer' }}
              key={'id'}
            >
              <TableCell>Order Date</TableCell>
              <TableCell>Order No</TableCell>
              <TableCell>Customer Name</TableCell>
              <TableCell>Shipping Address</TableCell>
              <TableCell>Shipping Method</TableCell>
              <TableCell>Subtotal</TableCell>
              <TableCell>Tax</TableCell>
              <TableCell>Shipping & Handling</TableCell>
              <TableCell>Shipping</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Refund</TableCell>
              <TableCell>Order Status</TableCell>
              <TableCell>Order Detail</TableCell>
              <TableCell>Shipping Date</TableCell>
              {/* <TableCell scope='row'>
                  {' '}
                  <ShowContainedSvg style={{ width: '20px', height: '20px' }} />
                </TableCell> */}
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
          {/* ))} */}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
