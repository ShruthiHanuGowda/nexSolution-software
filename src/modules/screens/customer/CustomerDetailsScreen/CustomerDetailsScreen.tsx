import { Box } from '@flyksoft/design';

import { CustomerDetailsBox } from './partials';

const CustomerDetailsScreen = () => {
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        pb: 4,
      }}
    >
      <CustomerDetailsBox />
    </Box>
  );
};

export default CustomerDetailsScreen;
