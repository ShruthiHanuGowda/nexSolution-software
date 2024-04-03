import { useAtom } from 'jotai';

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

import { purchaseOrderAtom } from '../../../../../NewPurchaseOrder';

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

export const ProductOverviewTable = () => {
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);

  return (
    <TableContainer component={Paper}>
      <Table size='small' sx={{ minWidth: 650 }} aria-label='simple table'>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 600, padding: '5px 2px' }}>
              Product Name
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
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
              align='center'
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
              align='center'
            >
              Total&nbsp;
            </TableCell>
            <TableCell
              sx={{ fontWeight: 600, padding: '5px 2px' }}
              align='center'
            ></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {purchaseOrder?.products?.map((row) => (
            <TableRow
              key={row.id}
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
                  {row.name}&nbsp;
                </Box>
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                {row.businessCost}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                {row.quantity}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                <InputText
                  inputProps={{
                    style: {
                      padding: '.3rem',
                      height: '30px',
                    },
                  }}
                  sx={{ width: '30px' }}
                  value={0}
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
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                {row.vat}
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
                {/* {row.total} */}#
              </TableCell>
              <TableCell sx={{ padding: '5px 2px' }} align='center'>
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
