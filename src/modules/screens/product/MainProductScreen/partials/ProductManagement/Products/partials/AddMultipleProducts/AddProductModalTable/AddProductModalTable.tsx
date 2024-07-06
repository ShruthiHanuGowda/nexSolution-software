import { useTranslation } from 'react-i18next';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import { Box } from '@flyksoft/design/components/importer';
import { CheckBox } from '@flyksoft/design/components/inputs/CheckBox/CheckBox';

export const AddProductModalTable = ({ productList, setProductList }) => {
  const { t } = useTranslation();
  const checkBoxHandler = (id: number) => {
    setProductList((productList) => {
      return productList.map((item) => {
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
                {t('Product Name')}
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                {t('Category')}
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                {t('Brand')}
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                {t('Business Cost')}
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                {t('QTY')}
              </TableCell>

              <TableCell sx={{ fontWeight: 600, fontSize: 14, p: 0, pb: 2 }}>
                {t('Vat')}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productList?.map((info) => (
              <TableRow sx={{ border: 'none' }} key={info.id}>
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
                  {info.name}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.categoryName}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.brand}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                    pl: 3,
                  }}
                >
                  {info.businessCost}
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {/* {info.quantity} */}
                  {info?.quantity[0]?.count}
                </TableCell>

                <TableCell
                  sx={{
                    fontSize: 13,
                    fontWeight: 500,
                    border: 'none',
                    p: 0,
                  }}
                >
                  {info.vat}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
