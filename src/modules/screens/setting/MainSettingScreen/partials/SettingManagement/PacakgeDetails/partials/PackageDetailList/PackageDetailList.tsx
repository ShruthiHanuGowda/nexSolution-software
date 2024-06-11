import { useNavigate } from 'react-router-dom';
import { Stack } from '@mui/material';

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
import { ROUTES } from '@flyksoft/routes/router';
const rows = [
  {
    ID: '1',
    ServiceGroup: 'Manicure',
    DiscountPrice: 'AED 20.00',
    QTY: '3',
    GroupPrice: 'AED 20.00',
  },
  {
    ID: '2',
    ServiceGroup: 'Shampoo',
    DiscountPrice: 'AED 40.00',
    QTY: '5',
    GroupPrice: 'AED 200.00',
  },
];

interface IPackageDetailList {
  items: [];
}

export const PackageDetailList: React.FC<IPackageDetailList> = (props) => {
  const navigate = useNavigate();

  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            border: 'none',
            '& th': {
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            <TableCell>Service Group</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell align='right'>Discount Price</TableCell>
            <TableCell align='right'>QTY</TableCell>
            <TableCell align='right'>Group Price</TableCell>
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
          }}
        >
          {props?.items?.map((item) => (
            <TableRow
              onClick={() => navigate(ROUTES.PRODUCT_DETAILS.main.href)}
              sx={{ cursor: 'pointer' }}
              key={item.id}
            >
              <TableCell scope='row'>
                {item?.services.map((service, index) => (
                  <Stack direction='row' gap='4px' sx={{ cursor: 'pointer' }}>
                    {!!index && (
                      <Body2 sx={{ color: '#808080' }} mr={1}>
                        Or
                      </Body2>
                    )}
                    {service.name}
                  </Stack>
                ))}
                {item?.products?.map((product, index) => (
                  <Stack direction='row' gap='4px' sx={{ cursor: 'pointer' }}>
                    {!!index && (
                      <Body2 sx={{ color: '#808080' }} mr={1}>
                        Or
                      </Body2>
                    )}
                    {product.name}
                  </Stack>
                ))}
                s
              </TableCell>
              <TableCell scope='row'>&nbsp;</TableCell>
              <TableCell align='right'>{item?.itemPrice}&nbsp;</TableCell>
              <TableCell align='right'>{item?.quantity}&nbsp;</TableCell>
              <TableCell align='right'>{item?.price}&nbsp;</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
