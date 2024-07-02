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
import { HideSvg } from '@flyksoft/icons/svg';
import { ShowContainedSvg } from '@flyksoft/icons/svg/common/ShowContained';

import { productInventoryReportResponse } from 'apis/Report/ReportApi';
import { ProductTable } from '../ProductTable/ProductTable';


interface ProductInvetoryTableProps {
  data: productInventoryReportResponse
}
export const ProductInvetoryTable: FC<ProductInvetoryTableProps> = ({ data }) => {


  const handleShowDetails = (category: string) => {
    setResultData((prevState) => {
      return prevState.map((row) => {
        if (row.category === category) {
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

  const [resultData, setResultData] = useState([...data.results.map((item) => ({ ...item, show: false }))])
  // const [resultData, setResultData] = useState([{
  //   category: 'Haircare',
  //   stock: '70',
  //   costValue: '1850.00',
  //   retailValue: '2549.00',
  //   products: [{
  //     product: "string",
  //     stock: 34,
  //     costValue: 23,
  //     retailValue: 43
  //   },
  //   {
  //     product: "string",
  //     stock: 34,
  //     costValue: 2443,
  //     retailValue: 43
  //   },
  //   {
  //     product: "string",
  //     stock: 34,
  //     costValue: 453,
  //     retailValue: 43
  //   }],
  //   show: false,
  // },
  // {
  //   category: 'Skin Care',
  //   stock: '35',
  //   costValue: '2050.00',
  //   retailValue: '3724.00',
  //   products: [{
  //     product: "fdf",
  //     stock: 34,
  //     costValue: 23,
  //     retailValue: 43
  //   },
  //   {
  //     product: "string",
  //     stock: 34,
  //     costValue: 23,
  //     retailValue: 43
  //   },
  //   {
  //     product: "mos",
  //     stock: 34,
  //     costValue: 23,
  //     retailValue: 43
  //   }],
  //   show: false,
  // },])
  // console.log(resultData);
  return (
    <TableContainer component={Paper}
      sx={{
        // padding: '2%',
        maxHeight: '700px',
        overflow: 'auto',
        mb: '16px',
        bgcolor: 'transparent'

      }}
    >
      <Table aria-label='simple table'
        sx={{
          textAlign: "center",
          position: "relative",
          borderCollapse: "separated",
          width: "100%",
        }}>
        <TableHead
          sx={{

            '& th': {
              backgroundColor: (theme) => theme.palette.grey[100],
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
              top: '0px',
              position: 'sticky',
              background: 'white',
              boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)'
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
            // backgroundColor: (theme) => theme.palette.common.white,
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
            '& tr:nth-of-type(even)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {resultData && resultData.length > 0 ? resultData.map((row, index) => (
            <>
              <TableRow
                onClick={() => handleShowDetails(row.category)}
                sx={{ cursor: 'pointer' }}
                key={row.category}
              >
                <TableCell scope='row'>{row.category}</TableCell>
                <TableCell scope='row'>{row.stock}</TableCell>
                <TableCell scope='row'>{row.costValue}</TableCell>
                <TableCell scope='row'>{row.retailValue}</TableCell>
                <TableCell scope='row'>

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
                      <ProductTable data={row.products} />
                    </TableCell>
                  </TableRow>
                </>
              )}
            </>
          )) : <TableRow sx={{ cursor: 'pointer', bgcolor: 'transparent' }} key={"No products"}><TableCell sx={{ border: 'none' }}>No products in stock in the selected period.</TableCell></TableRow>}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
