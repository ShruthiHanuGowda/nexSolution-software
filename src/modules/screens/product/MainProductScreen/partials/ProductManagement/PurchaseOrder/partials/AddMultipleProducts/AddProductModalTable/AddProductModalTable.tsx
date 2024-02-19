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
  return (
    <Box>
      <TableContainer component={Paper}>
        <Table sx={{ border: 'none' }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, fontSize: 15 }}>#</TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 15 }}>
                Product Name
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 15 }}>
                Business Cost
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 15 }}>QTY</TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 15 }}>
                Low QTY Alert
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 15 }}>Tax</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {addProductList.map((info) => (
              <TableRow sx={{ border: 'none' }}>
                <TableCell
                  sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                >
                  <CheckBox disabled checked={info.checked} />
                </TableCell>
                <TableCell
                  sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                >
                  {info.productName}
                </TableCell>
                <TableCell
                  sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                >
                  {info.BusinessCost}
                </TableCell>
                <TableCell
                  sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                >
                  {info.QTY}
                </TableCell>
                <TableCell
                  sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                >
                  {info.LowQTYAlert}
                </TableCell>
                <TableCell
                  sx={{ fontSize: 14, color: '#808080', border: 'none' }}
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
