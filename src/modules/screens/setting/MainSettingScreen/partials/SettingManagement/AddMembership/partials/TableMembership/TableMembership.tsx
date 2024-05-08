import { Box, Stack } from '@mui/material';
import { useFormikContext } from 'formik';
import { TMembership, TMembershipItem } from 'types/membership';

import {
  Body2,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import { AddSquare } from '@flyksoft/icons/svg';

import AddNewItem from './AddNewItem';
import SelectedServices from './SelectedServices';

export const TableMembership = () => {
  // const [AddGroupActivated, setAddGroupActivated] = useState(false);
  const formik = useFormikContext<TMembership>();
  console.log(111111111, formik.values);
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
            width: '100%',
          }}
        >
          <TableRow>
            <TableCell>Service Group</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>Discount Price</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Group Price</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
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
          {formik.values.items
            .sort((a, b) => a.id.localeCompare(b.id))
            ?.map((item) => {
              const itemIndex = formik.values.items.findIndex(
                (x) => x.id === item.id
              );
              return (
                <TableRow
                  key={item.id}
                  sx={{
                    '&>td': {
                      padding: '8px',
                    },
                  }}
                >
                  <TableCell scope='row'>
                    <Stack direction='column' gap='6px'>
                      <SelectedServices item={item} />
                      <AddNewItem item={item} />
                    </Stack>
                  </TableCell>
                  <TableCell></TableCell>
                  <TableCell>
                    <Box display='flex' sx={{ mt: 1 }} flexDirection='column'>
                      <Body2 fontSize={14} fontWeight={500}>
                        AED 00.00
                      </Body2>
                      <Body2 sx={{ color: '#808080' }}>Per service</Body2>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <FormikInputText
                      name={`items[${itemIndex}].quantity`}
                      inputProps={{
                        style: {
                          padding: '.3rem',
                          height: '30px',
                        },
                      }}
                      type='number'
                      sx={{ width: '60px' }}
                    />
                  </TableCell>
                  <TableCell>
                    <FormikInputText
                      inputProps={{
                        style: {
                          padding: '.3rem',
                          height: '30px',
                        },
                      }}
                      type='number'
                      name={`items[${itemIndex}].price`}
                      sx={{ width: '100px' }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          {/* {!AddGroupActivated && ( */}
          <TableRow key={'idmy2'}>
            <TableCell scope='row'>
              <Box
                display='flex'
                sx={{ mt: 1 }}
                flexDirection='row'
                onClick={() =>
                  formik.setFieldValue('items', [
                    ...formik.values.items,
                    {
                      id: (formik.values.items.length + 1).toString(),
                      price: 0,
                      products: [],
                      services: [],
                      quantity: 0,
                    } as TMembershipItem,
                  ])
                }
              >
                <AddSquare style={{ cursor: 'pointer' }} />
                <Body2
                  alignItems='center'
                  justifyContent='center'
                  display='flex'
                  sx={{
                    ml: 1,
                    color: (theme) => theme.palette.primary.main,
                    cursor: 'pointer',
                  }}
                >
                  Add Group
                </Body2>
              </Box>
            </TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
          </TableRow>
          {/* )}  */}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
