import { useState } from 'react';
import { Box } from '@flyksoft/design/components/importer';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  TableHead,
} from '@mui/material';

import { CheckBox } from '@flyksoft/design/components/inputs/CheckBox/CheckBox';

export const AddProductModalTable = () => {
  const [addProductList, setAddProductList] = useState([
    {
      id: 1,
      checked: false,
      productName: 'Shampoo',
      BusinessCost: 'AED 50.00',
      QTY: 100,
      LowQTYAlert: 15,
      Tax: '5%',
    },
    {
      id: 2,
      checked: false,
      productName: 'Conditioner',
      BusinessCost: 'AED 30.00',
      QTY: 70,
      LowQTYAlert: 5,
      Tax: '5%',
    },
    {
      id: 3,
      checked: false,
      productName: 'Treatment',
      BusinessCost: 'AED 70.00',
      QTY: 50,
      LowQTYAlert: 10,
      Tax: '5%',
    },
    {
      id: 4,
      checked: false,
      productName: 'Hair Mask',
      BusinessCost: 'AED 40.00',
      QTY: 100,
      LowQTYAlert: 15,
      Tax: '5%',
    },
  ]);
  const checkBoxHandler = (id: number) => {
    console.log(addProductList);
    setAddProductList((prevState) => {
      return prevState.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            checked: !item.checked,
          };
        } else {
          return item;
        }
      });
    });
  };
  return (
    <Box>
      <TableContainer component={Paper}>
        <Table sx={{ border: 'none' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                #
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                Product Name
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                Business Cost
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                QTY
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                Low QTY Alert
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                Tax
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {addProductList.map((info) => (
              <TableRow sx={{ border: 'none' }}>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  <CheckBox
                    onChange={() => checkBoxHandler(info.id)}
                    checked={info.checked}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.productName}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.BusinessCost}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.QTY}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.LowQTYAlert}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.Tax}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
