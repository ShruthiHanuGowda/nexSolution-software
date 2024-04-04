import { Box } from '@flyksoft/design';

import { AddCustomerFormBox } from './partials';

const AddCustomerScreen = () => {
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <AddCustomerFormBox />
    </Box>
  );
};

export default AddCustomerScreen;
