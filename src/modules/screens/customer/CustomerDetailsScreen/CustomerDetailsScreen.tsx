import { useEffect } from 'react';
import { useSetAtom } from 'jotai';

import { Box } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { CustomerDetailsBox } from './partials';

const CustomerDetailsScreen = () => {
  const setHeaderTitle = useSetAtom(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: 'Customer Details',
      describe: '',
    });
  }, []);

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
