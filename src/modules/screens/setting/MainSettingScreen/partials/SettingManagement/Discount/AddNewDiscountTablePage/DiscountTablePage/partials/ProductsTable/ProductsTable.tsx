import { TextField } from '@mui/material';
import { useAtom } from 'jotai';
import { IDiscountItemProduct } from 'types/Setting/Discount/Discount';

import {
  Body2,
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { DeleteSvg } from '@flyksoft/icons/svg';

import { productItemOptionSelected } from '../../DiscountTablePage';

export const ProductsTable = (props) => {
  const [productItems, setProductItems] = useAtom<IDiscountItemProduct[]>(
    productItemOptionSelected
  );

  console.log('productItems: ', productItems);

  const handleDiscountChange = (id: string | number, discount: number) => {
    setProductItems((prevState) => {
      return prevState.map((prd) => {
        if (prd.id === id) {
          return {
            ...prd,
            discount: discount,
          };
        } else return prd;
      });
    });
  };

  const handleVisitChange = (id: string | number, visit: number) => {
    setProductItems((prevState) => {
      return prevState.map((prd) => {
        if (prd.id === id) {
          return {
            ...prd,
            visit: visit,
          };
        } else return prd;
      });
    });
  };

  const handleDeleteProduct = (id: string | number) => {
    setProductItems((prevState) => {
      return prevState.filter((prd) => {
        return prd.id !== id;
      });
    });
  };

  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            <TableCell>Products</TableCell>
            <TableCell>Discounts</TableCell>
            <TableCell>Visits</TableCell>
            <TableCell>&nbsp;</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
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
          {productItems.map((prd, index) => (
            <TableRow
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={prd?.id || index}
            >
              <TableCell scope='row'>
                {' '}
                {prd?.products?.map((eachPrd) => {
                  return <Body2>{eachPrd?.name}</Body2>;
                })}
              </TableCell>
              <TableCell>
                {' '}
                <TextField
                  type='number'
                  sx={{
                    '&.MuiTextField-root': { width: '6rem' },
                    '& input': {
                      padding: '8px !important',

                      appearance: 'none'
                    },
                    '& input::-webkit-outer-spin-button': {
                      appearance: 'none'
                    },
                    '& input::-webkit-inner-spin-button': {
                      appearance: 'none'
                    },
                  }}
                  onChange={(e) =>
                    handleDiscountChange(prd.id, parseInt(e.target.value))
                  }
                  value={prd.discount}
                />{' '}
              </TableCell>
              <TableCell>
                {' '}
                <TextField
                  type='number'
                  sx={{
                    '&.MuiTextField-root': { width: '6rem' },
                    '& input': {
                      padding: '8px !important',

                      appearance: 'none'
                    },
                    '& input::-webkit-outer-spin-button': {
                      appearance: 'none'
                    },
                    '& input::-webkit-inner-spin-button': {
                      appearance: 'none'
                    },
                  }}
                  onChange={(e) =>
                    handleVisitChange(prd.id, parseInt(e.target.value))
                  }
                  value={prd.visit}
                />{' '}
              </TableCell>
              <TableCell>
                <ButtonBase
                  onClick={(event) => {
                    event.stopPropagation();
                    handleDeleteProduct(prd.id);
                  }}
                >
                  <DeleteSvg />
                </ButtonBase>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
