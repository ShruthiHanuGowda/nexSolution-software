import { Avatar, Grid, Typography } from '@mui/material';

import { Body1, Box, Subtitle2, Subtitle3 } from '@flyksoft/design';

const DetailTab = ({ membershipDetails }) => {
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
      <Box
        sx={{
          border: (theme) => `1px solid ${theme.palette.grey[400]}`,
          mt: 4,
        }}
      >
        <Box
          sx={{
            px: 4,
            pt: 2,
            pb: 1.5,
            display: 'flex',
            justifyContent: 'space-between',
            backgroundColor: (theme) => theme.palette.grey[300],
            borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
            borderRadius: `0 0 10px 10px`,
          }}
        >
          <Subtitle3
            sx={{
              fontWeight: 600,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            CATEGORY SERVICE
          </Subtitle3>
          <Subtitle3
            sx={{
              fontWeight: 600,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            # REMAINING
          </Subtitle3>
        </Box>
        <Box sx={{ px: 4, py: 3, display: 'grid', gap: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body1 sx={{ fontWeight: 600 }}>Skin Care </Body1>
            <Body1 sx={{ fontWeight: 600 }}>3</Body1>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body1 sx={{ fontWeight: 600 }}>Nails </Body1>
            <Body1 sx={{ fontWeight: 600 }}>6</Body1>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DetailTab;
