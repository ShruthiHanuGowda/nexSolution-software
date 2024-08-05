import { Avatar, Grid, Typography } from '@mui/material';

import {
  Body1,
  Box,
  Subtitle2,
  Subtitle3,
  TableContainer,
  TableHead,
} from '@flyksoft/design';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@flyksoft/design/components';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { CustomerMembershipWithIdDetailsResponse } from 'apis/Customer/customerApi';
const DetailTab = ({ membershipDetails, loading }: { membershipDetails: CustomerMembershipWithIdDetailsResponse, loading: boolean }) => {
  if (loading) {
    return <Loading />;
  }
  return (
    <Box sx={{ pt: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, pb: 5 }}>
        <Avatar
          sx={{
            width: {
              lg: '66px',
              // xs: '84px',
            },
            height: {
              lg: '66px',
              // xs: '84px',
            },
          }}
          alt='avatar'
        // src={customerSummary?.image}
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Subtitle2
            sx={{
              fontWeight: 600,
              color: '#101010',
              fontSize: { lg: 16, xs: 10 },
            }}
          >
            {membershipDetails?.customer?.firstName}{' '}
            {membershipDetails?.customer?.lastName}
          </Subtitle2>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 12, xs: 10 },
            }}
          >
            Customer since {membershipDetails?.customer?.customerSince}
          </Subtitle3>
        </Box>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={4}>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 14, xs: 10 },
            }}
          >
            Start Date
          </Subtitle3>
          <Typography>{membershipDetails?.createdAt}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 14, xs: 10 },
            }}
          >
            Price
          </Subtitle3>
          <Typography>{membershipDetails?.price}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 14, xs: 10 },
            }}
          >
            Expire Date
          </Subtitle3>
          <Typography>{membershipDetails?.expires}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 14, xs: 10 },
            }}
          >
            Product Discount
          </Subtitle3>
          <Typography>{membershipDetails?.productDiscount}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 14, xs: 10 },
            }}
          >
            Service Discount
          </Subtitle3>
          <Typography>{membershipDetails?.serviceDiscount}</Typography>
        </Grid>
      </Grid>
      <TableContainer
        component={Paper}
        sx={{
          border: (theme) => `1px solid ${theme.palette.grey[400]}`,
          mt: 3,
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
              {/* <TableCell
                      sx={{
                        borderBottom: 'none',
                        color: (theme) => theme.palette.text.secondary,
                      }}
                    >
                      PRICE
                    </TableCell> */}
              <TableCell
                sx={{
                  borderBottom: 'none',
                  color: (theme) => theme.palette.text.secondary,
                }}
              >
                QUANTITY
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {membershipDetails?.items?.map((service, index) => (
              <TableRow key={index}>
                <TableCell style={{ borderBottom: 'none' }}>
                  {service?.names?.map((name, i) => (
                    <Body1 sx={{ pr: 1, fontWeight: 600 }} key={i}>
                      {name}
                    </Body1>
                  ))}
                </TableCell>
                {/* <TableCell style={{ borderBottom: 'none' }}>
                        {service?.price}
                      </TableCell> */}
                <TableCell style={{ borderBottom: 'none' }}>
                  {service?.quantity}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default DetailTab;
