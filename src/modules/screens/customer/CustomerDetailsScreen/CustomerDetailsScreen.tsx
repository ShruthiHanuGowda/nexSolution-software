import { Box } from '@flyksoft/design';

import { CustomerDetailsBox } from './partials';

const CustomerDetailsScreen = () => {
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        height: "calc(100vh - 135px)",
        overflow: 'hidden',
      }}
    >
      <CustomerDetailsBox />
    </Box>
  );
};

export default CustomerDetailsScreen;
