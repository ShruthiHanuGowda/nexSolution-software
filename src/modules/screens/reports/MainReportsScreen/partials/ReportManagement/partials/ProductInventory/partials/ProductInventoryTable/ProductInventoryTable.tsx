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
import { HideSvg } from '@flyksoft/icons/svg';
import { ShowContainedSvg } from '@flyksoft/icons/svg/common/ShowContained';

import { ProductTable } from '../ProductTable/ProductTable';

export const ProductInvetoryTable = () => {
  const [rows, setRows] = useState([
    {
      Product_Category: 'Haircare',
      Stock: '70',
      Cost_Value: '1850.00',
      Retail_Value: '2549.00',
      show: false,
    },
    {
      Product_Category: 'Skin Care',
      Stock: '35',
      Cost_Value: '2050.00',
      Retail_Value: '3724.00',
      show: false,
    },
  ]);

  const handleShowDetails = (id: number) => {
    setRows((prevState) => {
      return prevState.map((row) => {
        if (row.Product_Category === id) {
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
            <TableCell>Product Category</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Cost Value</TableCell>
            <TableCell>Retail Value</TableCell>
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
                onClick={() => handleShowDetails(row.Product_Category)}
                sx={{ cursor: 'pointer' }}
                key={row.Product_Category}
              >
                <TableCell scope='row'>{row.Product_Category}</TableCell>
                <TableCell scope='row'>{row.Stock}</TableCell>
                <TableCell scope='row'>{row.Cost_Value}</TableCell>
                <TableCell scope='row'>{row.Retail_Value}</TableCell>
                <TableCell scope='row'>
                  {' '}
                  {row.show ? (
                    <HideSvg style={{ width: '20px', height: '20px' }} />
                  ) : (
                    <ShowContainedSvg
                      style={{ width: '20px', height: '20px' }}
                    />
                  )}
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
                      <ProductTable />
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
