import { Grid } from '@mui/material';

import { Body1, Body2 } from '@flyksoft/design/components';

const VendorInfo = ({ purchaseOrder }) => {
  return (
    <>
      {' '}
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Vendor
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.name}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Address
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.address}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Date
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.orderDate}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Email
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.email}
        </Body1>
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Phone Number
        </Body2>
        <Body1 fontSize={15} fontWeight={500}>
          {purchaseOrder?.vendor?.phone}
        </Body1>
      </Grid>
    </>
  );
};

export default VendorInfo;
