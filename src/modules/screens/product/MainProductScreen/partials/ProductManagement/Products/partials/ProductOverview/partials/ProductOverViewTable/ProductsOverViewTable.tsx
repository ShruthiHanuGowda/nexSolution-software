import {
  Table,
  TableBody,
  TableHead,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Box,
} from '@flyksoft/design/components/importer';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useTheme } from '@flyksoft/design/hooks/importer';
function createData(
  productName: string,
  businessCost: string,
  stock: number,
  QTY: number,
  price: string,
  vat: string,
  total: string
) {
  return { productName, businessCost, stock, QTY, price, vat, total };
}
const rows = [
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
];

export const ProductOverviewTable = () => {
  return (
    <TableContainer component={Paper}>
      <Table size = "small" sx={{ minWidth: 650 }} aria-label='simple table'>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 600, padding: '5px 2px' }}>
              Product Name
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='left'
            >
              Business Cost&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Stock&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='left'
            >
              &nbsp;QTY
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Price&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            >
              Vat&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='right'
            >
              Total&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='right'
            ></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.productName}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell
                component='th'
                sx={{ fontWeight: 600, fontSize: 14, padding: '5px 2px' }}
                scope='row'
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'start',
                    alignItems: 'center',
                    padding: '5px 2px',
                  }}
                >
                  {row.productName}&nbsp;
                </Box>
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='left'>
                {row.businessCost}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                {row.stock}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                <InputText
                  inputProps={{
                    style: {
                      padding: '.3rem',
                      height: '30px',
                    },
                  }}
                  sx={{width : '30px'}}
                  value={row.QTY}
                />
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                <InputText
                  inputProps={{
                    style: {
                      padding: '.3rem',
                      height: '30px',
                    },
                  }}
                  sx={{
                    width: '100px',
                  }}
                  value={row.price}
                />
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='right'>
                {row.vat}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='right'>
                {row.total}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='right'>
                {' '}
                <TrashSvg />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
