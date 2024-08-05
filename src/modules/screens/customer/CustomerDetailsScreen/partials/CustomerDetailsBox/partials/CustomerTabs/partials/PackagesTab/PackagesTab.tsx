import { useGetCustomerPackages } from 'apis/Customer/customerApi';
import { useParams } from 'react-router-dom';

import {
  Badge,
  Body1,
  Body2,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@flyksoft/design/components';
import { Skeleton } from '@mui/material';

export const PackagesTab = () => {
  const { id } = useParams();
  const { data: customerPackages, isLoading } = useGetCustomerPackages(id!);
  if (isLoading) {
    return (
      <>
        <Skeleton variant='rectangular' width={"100%"} height={"200px"} sx={{ mt: 1 }} />
        <Skeleton variant='rectangular' width={"100%"} height={"200px"} sx={{ mt: 1 }} />
        <Skeleton variant='rectangular' width={"100%"} height={"200px"} sx={{ mt: 1 }} />
      </>
    );
  }
  if (customerPackages?.maxItemsCount === 0) {
    return (
      <Body1
        sx={{
          color: (theme) => theme.palette.text.primary,
          fontSize: '18px',
          fontWeight: 500,
          py: 3,
        }}
      >
        There is no active package for customers.
      </Body1>
    );
  }
  return (
    <>
      {customerPackages?.results?.map((item) => (
        <Box
          sx={{
            mt: { lg: 3, xs: 2 },
            backgroundColor: (theme) => theme.palette.background.paper,
            py: 2,
            px: { lg: 4, xs: 2 },
            display: 'grid',
            gap: 2,
            borderRadius: (theme) => theme.spacing(1.3),
            boxShadow: (theme) => theme.shadows[15],
          }}
        >
          <Body1
            sx={{
              display: 'flex',
              alignItems: 'center',
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
          >
            {item?.package}
            <Body2 sx={{ fontWeight: 500, pl: 1 }}>
              {' '}
              (Expire: {item?.expireDate})
            </Body2>
          </Body1>
          <Box
            sx={{
              display: 'flex',
              // pb: 4,
              gap: 1,
              alignItems: 'center',
            }}
          >
            <Badge
              sx={{
                pl: 1,
                mr: 0.5,
                '& .MuiBadge-badge': {
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                },
              }}
              color={item?.type === 'package' ? 'primary' : 'secondary'}
              overlap='circular'
              badgeContent=' '
              variant='dot'
            ></Badge>
            <Body1
              sx={{
                fontWeight: 500,
                color: '#101010',
                fontSize: { lg: 14, xs: 10 },
              }}
            >
              {item?.type}
            </Body1>
          </Box>
          <TableContainer
            component={Paper}
            sx={{
              border: (theme) => `1px solid ${theme.palette.grey[400]}`,
            }}
          >
            <Table>
              <TableHead
                sx={{
                  backgroundColor: 'lightgray',
                  height: '40px',
                  borderRadius: 5,
                  '.MuiTableCell-head ': {
                    py: '8px',
                  },
                }}
              >
                <TableRow>
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      color: (theme) => theme.palette.text.secondary,
                    }}
                  >
                    SERVICE GROUP
                  </TableCell>
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      color: (theme) => theme.palette.text.secondary,
                    }}
                  >
                    PRICE
                  </TableCell>
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      color: (theme) => theme.palette.text.secondary,
                    }}
                  >
                    GROUP PRICE
                  </TableCell>
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      color: (theme) => theme.palette.text.secondary,
                    }}
                  >
                    QUANTITY
                  </TableCell>
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      color: (theme) => theme.palette.text.secondary,
                    }}
                  >
                    INITIAL QUANTITY
                  </TableCell>
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      color: (theme) => theme.palette.text.secondary,
                    }}
                  >
                    USED QUANTITY
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {item?.items?.map((service, index) => (
                  <TableRow key={index}>
                    <TableCell style={{ borderBottom: 'none' }}>
                      {service?.name?.map((name, i) => (
                        <Body1 sx={{ pr: 1, fontWeight: 600 }} key={i}>
                          {name}
                        </Body1>
                      ))}
                    </TableCell>
                    <TableCell style={{ borderBottom: 'none' }}>
                      {item?.currencyType} {service?.price}
                    </TableCell>
                    <TableCell style={{ borderBottom: 'none' }}>
                      {item?.currencyType} {service?.groupPrice}
                    </TableCell>
                    <TableCell align='center' style={{ borderBottom: 'none' }}>
                      {service?.quantity}
                    </TableCell>
                    <TableCell align='center' style={{ borderBottom: 'none' }}>
                      {service?.initialQuantity}
                    </TableCell>
                    <TableCell align='center' style={{ borderBottom: 'none' }}>
                      {service?.usedQuantity}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Body1 sx={{ fontWeight: 600, textAlign: 'end' }}>
            Total Price: {item?.currencyType} {item?.total}
          </Body1>
        </Box>
      ))}
    </>
  );
};
